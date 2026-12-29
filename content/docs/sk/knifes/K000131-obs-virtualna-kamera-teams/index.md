---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-12-29T19:37:11.948882+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript
id: "K000131"

# Unikátne UUID – generuje skript
guid: "8fb6c3ef-b23e-40d6-b782-59009ce17f82"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "knife"

# Názov zápisu – dopĺňa používateľ
title: "K000131 – OBS virtuálna kamera v Teams"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Ako ukázať v Microsoft Teams to, čo skladáš v OBS: virtuálnou kamerou alebo zdieľaním okna projektora."


# 👥 AUTHORSHIP ------------------------------------------------------

# Hlavný autor – z globálneho configu
author: "Roman Kazicka"

# Zoznam autorov – generuje skript
authors:
  - "Roman Kazicka"


# 🗂 CLASSIFICATION ---------------------------------------------------

# Nadradená kategória – môže doplniť používateľ
category: "KNIFE"

# Typ dokumentu (guide, case, tutorial...) – používateľ (voliteľné)
type: "guide"

# Priorita (low/medium/high) – voliteľné
priority: ""

# Tagy – odporúča sa 2–6 tagov.
# Typy tagov:
#   - rámce: knife, 7ds, sdlc, q12
#   - účel: tutorial, guide, pattern, case-study
#   - téma: git, backup, ai, communication
#   - úroveň: beginner, intermediate, advanced
tags: ["knife", "obs", "teams", "guide", "beginner"]


# 🌍 LOCALIZATION -----------------------------------------------------

# Jazyk dokumentu – doplní skript podľa štruktúry
locale: "sk"


# 🕒 LIFECYCLE --------------------------------------------------------

# Dátum vytvorenia – generuje skript
created: "2026-12-29"

# Dátum poslednej úpravy – dopĺňa človek
modified: "2026-12-29"

# Stav dokumentu – default "backlog"
status: "inProgress"

# Viditeľnosť – default "public"
privacy: "public"


# ⚖ INTELLECTUAL PROPERTY -------------------------------------------

# Držiteľ práv k obsahu – dopĺňa skript
rights_holder_content: "Roman Kazicka"

# Systémový vlastník práv
rights_holder_system: "CAA / KNIFE / LetItGrow"

# Licencia
license: "CC-BY-NC-SA-4.0"

# Disclaimer
disclaimer: "Use at your own risk. Methods provided as-is; participation is voluntary and context-aware."

# Copyright
copyright: "© 2025 Roman Kazicka"


# 🔗 ORIGIN / PROVENANCE ---------------------------------------------

# Repozitár pôvodu
origin_repo: ""

# URL pôvodného repozitára
origin_repo_url: ""

# Commit pôvodu
origin_commit: ""

# Branch pôvodu
origin_branch: ""

# Systém pôvodu (CAA/KNIFE/STHDF…)
origin_system: "CAA"

# Pôvodný autor
origin_author: "Roman Kazicka"

# Importovaný zdroj
origin_imported_from: ""

# Dátum importu
origin_import_date: ""


# 🧱 RESERVED ---------------------------------------------------------

fm_reserved1: ""
fm_reserved2: ""
---

# OBS virtuálna kamera v Teams

> **KNIFE** – Knowledge In Friendly Examples
> **Séria:** Nahrávanie a vysielanie s OBS
> **Úroveň:** Beginner
> **Tagy:** `obs` `teams` `virtuálna kamera` `macOS`

:::caution In Progress
Postup je zostavený z dokumentácie a skúseností komunity, stav k 29. 12. 2026. Na vlastnom počítači ešte nebol celý vyskúšaný.
:::

## 🎯 Čo rieši (účel, cieľ)

V OBS si poskladáš obraz z kamery, obrazovky, mobilu a textov. Chceš, aby ho v Teams videli ostatní.

## 🧩 Ako to rieši (princíp)

**Virtuálna kamera** je výstup OBS, ktorý sa ostatným programom tvári ako webkamera. Teams si ju vyberie namiesto skutočnej kamery.

| Čo | Ide cez virtuálnu kameru? |
|---|---|
| Obraz aktívnej scény | áno |
| Mikrofón | nie, vyberieš ho v Teams zvlášť |
| Hudba a zvuky z OBS | nie |

## 🧪 Ako to použiť (aplikácia)

### A. Virtuálna kamera (ty ako rečník)

1. V OBS vpravo dole, v paneli **Controls**, klikni **Start Virtual Camera**.
2. **Na Macu prvýkrát** treba povoliť rozšírenie kamery v **System Settings** (podľa verzie macOS v časti *Privacy & Security* alebo *General → Login Items & Extensions*). Potom OBS reštartuj.
3. Teams **úplne ukonči a spusti znova**, aby novú kameru našiel.
4. V Teams v nastavení zariadení vyber kameru **OBS Virtual Camera** a ako mikrofón svoj skutočný mikrofón.
5. Over v Nastaveniach macOS, že Teams má povolený prístup ku kamere.

### B. Zdieľanie okna projektora (keď ľudia majú čítať text)

Obraz z kamery Teams zmenšuje a môže ho orezať, drobné písmo potom nie je čitateľné. Vtedy:

1. V OBS klikni pravým na náhľad a otvor **projektor v okne** pre program (*Windowed Projector (Program)*).
2. V Teams daj **Zdieľať obsah** a vyber toto okno.
3. Ak majú počuť zvuk z počítača, zapni pri zdieľaní **zahrnúť zvuk počítača**.

| | Virtuálna kamera | Okno projektora |
|---|---|---|
| Kde ťa vidia | v políčku účastníka | veľké, ako zdieľaná obrazovka |
| Čitateľnosť textu | slabšia | lepšia |
| Zvuk z počítača | nie | áno, ak ho zapneš |

## 💡 Tipy a poznámky

- **Zrkadlový obraz** vo vlastnom náhľade ešte neznamená, že ho tak vidia ostatní. Over to z druhého zariadenia.
- **Kamera v zozname chýba:** skontroluj povolenie rozšírenia, reštartuj OBS aj Teams, prípadne počítač. Po aktualizácii Teams sa problém môže vrátiť.
- **Pred hovorom** si prepni scény a pozri, čo je na nich vidno: oznámenia, názvy súborov, rozhovory.
- Vyskúšaj si to v hovore sám so sebou z druhého zariadenia.

## ✅ Hodnota / Zhrnutie

- Rozprávaš a chceš pekný obraz: **virtuálna kamera**.
- Ukazuješ text alebo postup: **okno projektora**.
- Zvuk rieš v Teams, virtuálna kamera ho neprenáša.

## Zdroje

- [K000085 – OBS Fundamentals](../K000085-obs-fundamentals/index.md)
- https://obsproject.com/forum/threads/obs-virtual-camera-not-seen-on-microsoft-teams-on-macos.139929/
- https://learn.microsoft.com/en-us/answers/questions/4457912/mac-obs-virtual-camera-not-appearing-in-teams

<!-- body:start -->

<!-- nav:knifes -->
> [⬅ KNIFES – Prehľad](../knifes_overview/KNIFE_Overview_Blog.md) • [Zoznam](../knifes_overview/KNIFE_Overview_List.md) • [Detaily](../knifes_overview/KNIFE_Overview_Details.md)
---
