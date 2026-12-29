---
name: knife
description: Tvorba a údržba KNIFE záznamov (Knowledge In Friendly Examples) v tomto repozitári (verejný, Docusaurus, push na main = deploy). Použi pri každej úlohe so slovom KNIFE, pri novom K000XXX, prehľadoch, kontrole frontmatteru, SK/EN verziách, alebo keď autor povie "spravme z toho KNIFE".
---

# KNIFE skill

Úloha: $ARGUMENTS

Komunikácia po slovensky. Nič nekopíruj z existujúcich záznamov, používaj scaffold.

## 0. Rozsah
Pracuj len v tomto repozitári. Mimo neho čítaj alebo zapisuj len na výslovný pokyn. `CLAUDE.md` má prednosť pred týmto skillom.

- Config: `config/knifes/knifes_config.yml`. Scaffold: `make knifes-new ID= name= title=`.
- Status: backlog → inProgress → done → published. Ceny v texte povolené (orientačné + dátum).
- Repozitár je verejný, push na `main` = live. Nič dôverné.

## 1. Postup
1. **ID:** `ls content/docs/sk/knifes | grep '^K0' | sort | tail -3`, posledné + 1. Pozri, či téma už nie je pokrytá (`grep -ril kľúčové_slovo content/docs/sk/knifes`). Podklady z `_unclasified/` alebo `Resources/` neprepisuj, len z nich čerpaj.
2. **Scaffold:** `--name` NESMIE obsahovať ID (inak `K000125-K000125-...`). Použi `make knifes-new` alebo `python3 core/scripts/tools/new_item_instance.py --type knife --config <config> --id K000XXX --name slug --locale sk` (v zsh nepoužívaj `set -- $var`, zsh nerozdeľuje slová).
3. **Vymaž** `index_en.md` zo scaffoldu. Angličtina patrí do `content/docs/en/knifes/` (rovnaký ID, anglický slug; scaffold s `--locale en`). Scaffold nechá v EN súbore `locale: "sk"`, oprav na `en`, a nav pätička má anglické texty (`KNIFES – Overview • List • Details`).
4. **Frontmatter** (placeholdery sa nenahrádzajú): `title: "K000XXX – Názov"`, `description`, `type`, `tags` (2–6), `status`, `category: "KNIFE"` ak je prázdne. Neprepisuj `id`, `guid`.
5. **Telo:** nahraď `# Názov KNIFE (zmeň ma)`. Hlavička: `> **KNIFE** – Knowledge In Friendly Examples`, `> **Séria:**` (pre kurz: `Systemic Thinking in IT & Digital Fabrication`), `> **Úroveň:**`, `> **Tagy:**`. Sekcie: 🎯 Čo rieši → 🧩 Ako to rieši → 🧪 Ako to použiť → ✅ Hodnota / Zhrnutie → `## Zdroje` (`##`, nie `###`). Rozpracované: pridaj `:::caution In Progress`. Ponechaj `<!-- body:start -->` a pätičku `<!-- nav:knifes -->` (kópia z existujúceho KNIFE).
6. **Prehľady** sú generované, ručne ich neupravuj: `make knifes-overview LOCALE=sk` (a `en`), potom `make knifes-overview-commit`.
7. **Kontrola:** `make FM11-lint`, `make knifes-verify`; pred pushom v knifes_overview-03 `make build` (MDX chyby sa prejavia až tu).

## 2. Pasce (overené)
- **MDX:** nepoužívaj autolinky `<url>`; holé `<` a `{` mimo code blokov; raw HTML (`<img>`, `<a>`, `<iframe>`) pre lokálne súbory.
- **Obrázky len** `![alt](./img/x.png)`, súbor v `img/` vedľa `index.md`. Interaktívne HTML spomeň ako inline kód.
- **Relatívne odkazy** medzi KNIFE: `../K000XXX-slug/index.md`.
- **Ceny a čísla z webu** vždy označ „orientačne, stav k <dátum>“ a uveď zdroj; rozpory medzi zdrojmi napíš otvorene, nehádaj.
- **Neoverené príkazy** označ „prevzaté zo zdroja, nespustené“.
- Neprepisuj existujúci záznam bez pokynu; varianty = nové číslo alebo nová sekcia.

## 3. Čo robí KNIFE dobrým
Namerané, nie dohadnuté (tabuľka s dátumom, verziou, čo je overené a čo nie); spustiteľné príklady so vstupom a výstupom; príčina, nie symptóm; odporúčania zoradené podľa účinku.
**Pravidlo 5 minút:** ak úloha zabrala 5+ minút (chyba, nečakané správanie, nejasné rozhodnutie), na konci relácie navrhni KNIFE.

## 4. Commit a nahlásenie
Nepúšťaj commit ani push bez pokynu. Commit scoped (`git add content/docs/{sk,en}/knifes/K000XXX-*`), správa `feat(knife): K000XXX ...`, nepridávaj cudzie necommitnuté súbory. Na konci nahlás: ID, cesty, čo je neoverené, čo chýba (EN, prehľady, status, publikácia).
