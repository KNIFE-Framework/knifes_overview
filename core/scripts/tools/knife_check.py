#!/usr/bin/env python3
"""Kontrola obsahu v content/docs. Chyby vracajú kód 1, upozornenia nie. Nič nemení."""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
CONTENT = ROOT / "content" / "docs"
STATUSES = {"backlog", "draft", "inprogress", "done", "published"}
KNIFE_ID = re.compile(r"K\d{6}([_-][A-Za-z0-9_-]+)?")
COURSE_ID = re.compile(r"COUR_\d{3}(_[A-Z]{2})?")
SECRET = re.compile(r"ghp_[A-Za-z0-9]{20,}|github_pat_\w{20,}|sk-[A-Za-z0-9_-]{30,}|AIza[\w-]{30,}|-----BEGIN [A-Z ]*PRIVATE KEY")
IMAGE = re.compile(r"!\[[^\]]*\]\(\s*<?([^)>\s]+)")
RAW_LOCAL = re.compile(r"<(?:img|a|iframe|video|source)\b[^>]*?\b(?:src|href)\s*=\s*[\"'](?!https?:|mailto:|#|/)", re.I)
JSX = re.compile(r"^(import|export)\s.+\sfrom\s|require\(\s*['\"]", re.M)
MAX_PATH = 180  # rezerva pod limitom 260 znakov vo Windows


def frontmatter(text):
    match = re.match(r"\ufeff?---\s*\n(.*?)\n---\s*\n", text, re.S)
    if not match:
        return {}, text
    data = {}
    for line in match.group(1).splitlines():
        found = re.match(r"([A-Za-z_]+):\s*(?:\"([^\"]*)\"|'([^']*)'|([^#]*))", line)
        if found:
            data[found.group(1)] = next((v for v in found.groups()[1:] if v is not None), "").strip()
    return data, text[match.end():]


def module(path):
    """Jednoduchý module.yml: 'kľúč: hodnota' a zoznam 'lekcie'."""
    data, lessons = {}, []
    for line in path.read_text(encoding="utf-8").splitlines():
        if item := re.match(r"\s+-\s+(\S+)", line):
            lessons.append(item.group(1))
        elif pair := re.match(r"(\w+):\s*[\"']?([^\"'#]*)", line):
            data[pair.group(1)] = pair.group(2).strip()
    return data, lessons


def check_courses():
    errors = []
    for folder in sorted(p for p in CONTENT.glob("*/courses/*") if p.is_dir()):
        name = folder.relative_to(ROOT).as_posix()
        spec = folder / "module.yml"
        if not spec.is_file() or not (folder / "index.md").is_file():
            errors.append(f"{name}: kurz potrebuje index.md a module.yml")
            continue
        data, lessons = module(spec)
        if not lessons:
            errors.append(f"{name}: module.yml nemá žiadne lekcie")
        for item in [*lessons, data.get("kviz", ""), data.get("uloha", "")]:
            if not item or not (folder / item).is_file():
                errors.append(f"{name}: chýba súbor '{item}' z module.yml")
        try:
            wanted, limit = int(data["otazok_na_lekciu"]), int(data["hranica"])
        except (KeyError, ValueError):
            errors.append(f"{name}: module.yml potrebuje čísla otazok_na_lekciu a hranica")
            continue
        if not 0 < limit <= wanted:
            errors.append(f"{name}: hranica musí byť od 1 do {wanted}")
        quiz = folder / data.get("kviz", "")
        if not quiz.is_file():
            continue
        parts = re.split(r"^## +", quiz.read_text(encoding="utf-8"), flags=re.M)[1:]
        questions = {p.split()[0]: len(re.findall(r"^\d+\. ", p, re.M)) for p in parts if p.split()}
        for lesson in lessons:
            key = lesson.split("-")[0]
            if questions.get(key, 0) < wanted:
                errors.append(f"{name}: kvíz pre {key} má {questions.get(key, 0)} otázok, treba {wanted}")
    return errors


def check():
    errors, warnings, seen, empty = check_courses(), [], {}, 0
    files = sorted(p for p in CONTENT.rglob("*") if p.suffix in (".md", ".mdx") and p.is_file())
    for path in files:
        name = path.relative_to(ROOT).as_posix()
        text = path.read_text(encoding="utf-8", errors="replace")
        meta, body = frontmatter(text)
        generated = "knifes_overview" in path.parts

        # jazykové verzie majú spoločné id, guid je jedinečný vždy
        locale = path.relative_to(CONTENT).parts[0]
        for key, scope in (("id", locale), ("guid", "")):
            value = meta.get(key)
            if value:
                if (key, scope, value) in seen:
                    errors.append(f"{name}: rovnaké {key} '{value}' ako {seen[key, scope, value]}")
                seen.setdefault((key, scope, value), name)

        if meta.get("dao") and not generated:  # záznam (nie obyčajná stránka ani prehľad)
            for key in ("guid", "title", "created", "status"):
                if not meta.get(key):
                    errors.append(f"{name}: chýba '{key}'")
            if meta["dao"].lower() == "knife" and not KNIFE_ID.fullmatch(meta.get("id", "")):
                errors.append(f"{name}: id '{meta.get('id', '')}' nemá tvar K000001")
            if meta["dao"].lower() == "course" and not COURSE_ID.fullmatch(meta.get("id", "")):
                errors.append(f"{name}: id '{meta.get('id', '')}' nemá tvar COUR_001")
            if meta.get("status") and meta["status"].lower() not in STATUSES:
                warnings.append(f"{name}: neznámy status '{meta['status']}'")
            if meta.get("author") == "Tvoje meno":
                warnings.append(f"{name}: autor je stále 'Tvoje meno'")
            if "{{" in meta.get("description", ""):
                if meta["dao"].lower() == "knife":
                    warnings.append(f"{name}: nevyplnený popis (description)")
                else:
                    empty += 1  # kostry 7Ds, SDLC, Q12 majú desiatky prázdnych stránok

        if SECRET.search(text):
            errors.append(f"{name}: vyzerá to ako heslo alebo token")
        if len(name) > MAX_PATH:
            warnings.append(f"{name}: dlhá cesta ({len(name)} znakov), Windows ju nemusí zvládnuť")

        prose = re.sub(r"(```|~~~).*?\1|`[^`\n]*`", "", body, flags=re.S)  # ukážky kódu nekontrolujeme
        for target in IMAGE.findall(prose):
            if not re.match(r"[a-z]+:|/", target) and not (path.parent / target.split("#")[0].replace("%20", " ")).is_file():
                errors.append(f"{name}: chýba obrázok {target}")
        if RAW_LOCAL.search(prose):
            errors.append(f"{name}: HTML s relatívnou cestou dá na živom webe 404, použi ![popis](./img/subor.png)")
        if JSX.search(prose):
            warnings.append(f"{name}: JSX funguje len v Docusauruse")

    if empty:
        warnings.append(f"{empty} stránok v 7Ds, SDLC a Q12 nemá vyplnený popis")
    for line in warnings:
        print("upozornenie:", line)
    for line in errors:
        print("CHYBA:", line)
    print(f"Skontrolované súbory: {len(files)}, chyby: {len(errors)}, upozornenia: {len(warnings)}")
    return 1 if errors else 0


if __name__ == "__main__":
    for stream in (sys.stdout, sys.stderr):
        stream.reconfigure(errors="replace")
    sys.exit(check())
