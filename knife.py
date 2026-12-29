#!/usr/bin/env python3
"""Jeden vstupný bod pre KNIFE repozitár (Windows, macOS, Linux)."""
import argparse, datetime, hashlib, os, re, shutil, signal, subprocess, sys, time, unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent
CONTENT = ROOT / "content" / "docs"
SITE = ROOT / "publishing" / "docusaurus"
PUB_DOCS = SITE / "docs"
PUB_ASSETS = SITE / "static" / "assets"
TOOLS = ROOT / "core" / "scripts" / "tools"
LOCALES = ("sk", "en")
TYPES = {"knife": "knifes", "course": "courses", "sdlc": "sdlc", "7ds": "7ds", "q12": "q12"}  # typ -> priečinok v config/


# ponúkame len typy, ktoré má repozitár nakonfigurované
AVAILABLE = [t for t, f in TYPES.items() if (ROOT / "config" / f / f"{f}_config.yml").is_file()]


def run(cmd, cwd=ROOT, env=None):
    code = subprocess.call([str(c) for c in cmd], cwd=cwd, env=env)
    if code:
        sys.exit(code)


def python(script, *args):
    run([sys.executable, TOOLS / script, *args], env={**os.environ, "PYTHONUTF8": "1"})


def git(*args):
    try:
        return subprocess.check_output(["git", *args], cwd=ROOT, text=True, stderr=subprocess.DEVNULL).strip()
    except (OSError, subprocess.CalledProcessError):
        return ""


# ── new ────────────────────────────────────────────────────────────────
def slug(text):
    plain = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode()
    result = re.sub(r"[^A-Za-z0-9]+", "-", plain).strip("-")
    if not result:
        sys.exit(f"Z názvu '{text}' sa nedá urobiť meno priečinka.")
    return result


def next_knife_id():
    found = [int(m.group(1)) for p in CONTENT.glob("*/knifes/**/K*") if (m := re.match(r"K(\d{6})", p.name))]
    return f"K{max(found, default=0) + 1:06d}"


def next_course_id():
    found = [int(m.group(1)) for p in CONTENT.glob("*/courses/COUR_*") if (m := re.match(r"COUR_(\d{3})", p.name))]
    return f"COUR_{max(found, default=0) + 1:03d}"


def cmd_new(a):
    require_setup(stop=True)
    a.locale = a.locale or setting("default_locale", "sk")
    name = slug(a.name)
    if a.type == "course":
        name = name.replace("-", "_")  # COUR_001_Nazov_kurzu
    numbered = {"knife": next_knife_id, "course": next_course_id}
    ident = a.id or (numbered[a.type]() if a.type in numbered else f"{a.type}-{name}")
    folder = TYPES[a.type]
    python("new_item_instance.py", "--type", a.type, "--config", f"config/{folder}/{folder}_config.yml",
           "--id", ident, "--name", name, "--title", a.title or a.name, "--locale", a.locale, "--exists", a.exists)


# ── prvé nastavenie klonu ──────────────────────────────────────────────
SETTINGS = ROOT / "config" / "global.yml"
DEFAULT_TITLE = "KNIFE Starter"
BANNER = re.compile(r"<!-- setup:start -->.*?<!-- setup:end -->\n+", re.S)


def setting(key, default=""):
    text = SETTINGS.read_text(encoding="utf-8")
    found = re.search(rf'^{key}:[ \t]*"?([^"\n]*)"?[ \t]*$', text, re.M)
    return found.group(1).strip() if found and found.group(1).strip() else default


def save_settings(values):
    text = SETTINGS.read_text(encoding="utf-8").rstrip("\n") + "\n"
    for key, value in values.items():
        line = f'{key}: "{value}"'
        text, hits = re.subn(rf"^{key}:.*$", lambda _: line, text, flags=re.M)
        if not hits:
            text += line + "\n"
    SETTINGS.write_text(text, encoding="utf-8", newline="\n")


def needs_setup():
    # pôvodnú platformu si jej autor označí: git config knife.platform true
    return setting("setup_done") != "true" and git("config", "knife.platform") != "true"


def require_setup(stop):
    if not needs_setup():
        return
    message = "POZOR: repozitár ešte nebol prispôsobený. Jednorazový krok: python knife.py setup (v Claude Code /setup)"
    if stop:
        sys.exit(message)
    print(message, flush=True)


def cmd_setup(a):
    git_name = git("config", "user.name")
    questions = [
        ("author", "Autor obsahu", setting("author", git_name)),
        ("site_title", "Názov webu", setting("site_title", DEFAULT_TITLE)),
        ("license", "Licencia obsahu", setting("license", "CC-BY-4.0")),
        ("default_locale", "Jazyk nových záznamov (sk/en)", setting("default_locale", "sk")),
        ("language", "Jazyk, v ktorom s tebou hovorí AI (sk, en, cs, de …)", setting("language", "sk")),
    ]
    values = {}
    for key, label, default in questions:
        value = getattr(a, key)
        if value is None and not a.yes:
            try:
                value = input(f"{label} [{default}]: ").strip()
            except (EOFError, KeyboardInterrupt):
                sys.exit("\nNastavenie zrušené, nič sa nezmenilo. Bez otázok: python knife.py setup --yes")
        values[key] = (value or default).replace('"', "").strip()
    if not values["author"]:
        sys.exit('Chýba autor. Zadaj ho cez --author alebo git config user.name "Meno Priezvisko"')
    if values["default_locale"] not in LOCALES:
        sys.exit("Jazyk musí byť sk alebo en.")
    old_title = setting("site_title", DEFAULT_TITLE)
    if values["author"] == git_name:
        values["author"] = ""  # každý, kto v repozitári píše, dostane svoje meno z Gitu
    save_settings({**values, "setup_done": "true"})

    (ROOT / ".github" / "dependabot.yml").unlink(missing_ok=True)  # údržbu balíkov robí platforma, nie používateľ
    readme = ROOT / "README.md"
    text = BANNER.sub("", readme.read_text(encoding="utf-8"))
    readme.write_text(text.replace(f"# {old_title}\n", f"# {values['site_title']}\n", 1), encoding="utf-8", newline="\n")
    home = CONTENT / "index.md"
    if home.is_file():
        home.write_text(home.read_text(encoding="utf-8").replace(old_title, values["site_title"]), encoding="utf-8", newline="\n")
    print(f"Hotovo. Autor nových záznamov: {values['author'] or git_name}. Zmeny ulož do Gitu (commit).")


# ── obsah → web ────────────────────────────────────────────────────────
def mirror(src, dst, skip=()):
    """Spraví z dst kópiu src. Zapisuje len zmenené súbory, nadbytočné v dst maže."""
    wanted = set()
    for path in src.rglob("*"):
        rel = path.relative_to(src)
        if rel.parts[0] in skip or not path.is_file() or path.name == ".DS_Store":
            continue
        wanted.add(rel)
        target = dst / rel
        stat = path.stat()
        if target.is_file() and target.stat().st_size == stat.st_size and target.stat().st_mtime_ns == stat.st_mtime_ns:
            continue
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(path, target)
    for path in sorted(dst.rglob("*"), reverse=True):
        if path.is_file() and path.relative_to(dst) not in wanted:
            path.unlink()
        elif path.is_dir() and not any(path.iterdir()):
            path.rmdir()


def sync():
    if not CONTENT.is_dir():
        sys.exit(f"Chýba {CONTENT}")
    PUB_DOCS.mkdir(parents=True, exist_ok=True)
    mirror(CONTENT, PUB_DOCS, skip=("assets",))
    if (CONTENT / "assets").is_dir():
        PUB_ASSETS.mkdir(parents=True, exist_ok=True)
        mirror(CONTENT / "assets", PUB_ASSETS)


def cmd_overview(_=None):
    for locale in LOCALES:
        if (CONTENT / locale / "knifes").is_dir():
            python("knife_overview_generate.py", "--root", "content/docs", "--fm-core", "core/templates/system/FM-Core.md",
                   "--out-dir", f"content/docs/{locale}/knifes/knifes_overview", "--locale", locale)


def cmd_check(_):
    python("knife_check.py")


# ── denník ─────────────────────────────────────────────────────────────
DIARY = CONTENT / "sk" / "dennik.md"


def plain(text):
    """Správa z Gitu ako obyčajný text, aby nepokazila stránku."""
    text = text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    text = text.replace("{", "&#123;").replace("}", "&#125;").replace("`", "'")
    return re.sub(r"([\\\[\]*_|#])", r"\\\1", text)


def cmd_diary(_=None):
    """Zapíše správy z commitov do jedného súboru, najnovšie hore."""
    if setting("diary", "true") == "false":  # v config/global.yml: diary: "false"
        return
    try:
        log = subprocess.check_output(
            ["git", "log", "--date=format:%Y-%m-%d %H:%M", "--pretty=format:%h%x1f%ad%x1f%s%x1f%b%x1e"],
            cwd=ROOT, encoding="utf-8", errors="replace", stderr=subprocess.DEVNULL)
    except (OSError, subprocess.CalledProcessError):
        log = ""
    url = repo_url()
    lines = ['---', 'title: "Denník"', '---', '', '# Denník', '',
             'Čo a kedy sa v tomto repozitári zmenilo. Vzniká sám zo správ pri ukladaní do Gitu (commit).']
    day = None
    for entry in filter(str.strip, log.split("\x1e")):
        ident, when, subject, body = entry.strip("\n").split("\x1f")
        date, clock = when.split(" ")
        if date != day:
            day = date
            lines += ["", f"## {date}", ""]
        link = f"[{ident}]({url}/commit/{ident})" if url else ident
        lines.append(f"- **{clock}** {plain(subject)} ({link})")
        for extra in body.splitlines():
            if extra.strip() and not extra.startswith("Co-Authored-By:"):
                lines.append(f"  <br/>{plain(extra.strip().lstrip('- '))}")
    if day is None:
        lines += ["", "Zatiaľ tu nie je žiadny záznam."]
    if DIARY.parent.is_dir():
        DIARY.write_text("\n".join(lines) + "\n", encoding="utf-8", newline="\n")


# ── Docusaurus ─────────────────────────────────────────────────────────
def npm():
    found = shutil.which("npm")  # na Windows nájde npm.cmd
    if not found:
        sys.exit("Chýba Node.js (npm). Nainštaluj verziu z .nvmrc: https://nodejs.org")
    # po aktualizácii sa zmení package-lock.json a balíky treba nainštalovať znova
    wanted = hashlib.sha256((SITE / "package-lock.json").read_text(encoding="utf-8").encode()).hexdigest()
    stamp = SITE / "node_modules" / ".knife-lock"
    if not stamp.is_file() or stamp.read_text(encoding="utf-8") != wanted:
        print("Inštalujem balíky webu (npm ci)…", flush=True)
        run([found, "ci"], cwd=SITE)
        stamp.write_text(wanted, encoding="utf-8")
    return found


def repo_url():
    remote = re.sub(r"^git@github\.com:", "https://github.com/", git("remote", "get-url", "origin")).removesuffix(".git")
    return remote if remote.startswith("https://github.com/") else ""


def site_env(default_url):
    env = dict(os.environ)
    env.setdefault("SITE_TITLE", setting("site_title", DEFAULT_TITLE))
    env.setdefault("SITE_URL", default_url)
    env.setdefault("BASE_URL", "/")
    env.setdefault("GITHUB_REPO_URL", repo_url())
    env.setdefault("RELEASE_TAG", git("describe", "--tags", "--always") or "dev")
    env.setdefault("COMMIT_SHA", git("rev-parse", "--short", "HEAD") or "local")
    env.setdefault("BUILD_DATE", datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d %H:%M:%S UTC"))
    env.setdefault("NODE_OPTIONS", "--max-old-space-size=16384")
    return env


def cmd_dev(a):
    require_setup(stop=False)
    tool = npm()
    cmd_overview()
    cmd_diary()
    sync()
    signal.signal(signal.SIGTERM, signal.default_int_handler)  # kill ukončí aj server
    server = subprocess.Popen([tool, "start", "--", *a.extra], cwd=SITE, env=site_env("http://localhost:3000"),
                              start_new_session=os.name != "nt")
    try:
        while server.poll() is None:
            time.sleep(1)
            try:
                sync()
            except OSError as error:  # súbor sa práve ukladá alebo presúva
                print(f"Synchronizácia sa zopakuje: {error}")
    except KeyboardInterrupt:
        pass
    finally:
        if server.poll() is None:
            if os.name == "nt":
                subprocess.call(["taskkill", "/F", "/T", "/PID", str(server.pid)])
            else:
                os.killpg(server.pid, signal.SIGTERM)  # npm aj jeho podprocesy
            server.wait()


def cmd_build(a):
    require_setup(stop=False)
    tool = npm()
    if a.clean:
        for folder in (PUB_DOCS, PUB_ASSETS, SITE / "build", SITE / ".docusaurus"):
            shutil.rmtree(folder, ignore_errors=True)
    cmd_overview()
    cmd_diary()
    sync()
    extra = (["--no-minify"] if a.fast else []) + a.extra
    public_url = setting("site_url", "http://localhost:3000")  # verejná adresa: site_url v config/global.yml
    run([tool, "run", "build", "--", *extra], cwd=SITE, env=site_env(public_url))


def cmd_serve(a):
    run([npm(), "run", "serve", "--", *a.extra], cwd=SITE, env=site_env("http://localhost:3000"))


def main():
    for stream in (sys.stdout, sys.stderr):
        stream.reconfigure(errors="replace")  # konzola Windows nemusí vedieť všetky znaky
    parser = argparse.ArgumentParser(prog="knife.py", description="KNIFE repozitár: nový záznam, náhľad, zostavenie.")
    sub = parser.add_subparsers(dest="command", required=True)

    p = sub.add_parser("new", help="založí " + ", ".join(AVAILABLE))
    p.add_argument("type", choices=AVAILABLE)
    p.add_argument("name", help='názov, napr. "Môj prvý záznam"')
    p.add_argument("--title")
    p.add_argument("--id", help="predvolene ďalšie voľné číslo (K… alebo COUR_…)")
    p.add_argument("--locale", choices=LOCALES, help="predvolene podľa nastavenia")
    p.add_argument("--exists", default="error", choices=("error", "skip", "replace"))
    p.set_defaults(func=cmd_new)

    p = sub.add_parser("setup", help="jednorazové prispôsobenie klonu")
    p.add_argument("--author")
    p.add_argument("--title", dest="site_title", help="názov webu")
    p.add_argument("--license")
    p.add_argument("--language", help="jazyk rozhovoru s AI")
    p.add_argument("--locale", dest="default_locale", choices=LOCALES)
    p.add_argument("--yes", action="store_true", help="bez otázok, chýbajúce hodnoty predvolené")
    p.set_defaults(func=cmd_setup)

    sub.add_parser("dev", help="živý náhľad na http://localhost:3000").set_defaults(func=cmd_dev)
    p = sub.add_parser("build", help="zostaví web do publishing/docusaurus/build")
    p.add_argument("--fast", action="store_true", help="bez minifikácie")
    p.add_argument("--clean", action="store_true", help="najprv zmaže vygenerované priečinky")
    p.set_defaults(func=cmd_build)
    sub.add_parser("serve", help="zobrazí zostavený web").set_defaults(func=cmd_serve)
    sub.add_parser("overview", help="prehľady List, Blog, Details").set_defaults(func=cmd_overview)

    sub.add_parser("diary", help="zapíše správy z commitov do denníka").set_defaults(func=cmd_diary)

    sub.add_parser("check", help="skontroluje záznamy, nič nemení").set_defaults(func=cmd_check)

    args, extra = parser.parse_known_args()
    if extra and args.command not in ("dev", "build", "serve"):
        parser.error("neznáme parametre: " + " ".join(extra))
    args.extra = extra
    args.func(args)


if __name__ == "__main__":
    main()
