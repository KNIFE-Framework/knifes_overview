---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-12-05T09:51:56.041679+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript
id: "K000127"

# Unikátne UUID – generuje skript
guid: "73ddb2c4-ad4d-4b28-a6f6-7b3f0678e8c9"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "knife"

# Názov zápisu – dopĺňa používateľ
title: "K000127 – AI video: porovnanie nástrojov"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Prehľad a rozhodovacie pravidlo: Claude, Gemini, Higgsfield, Runway, Kling, Sora, HeyGen a kombinácie."


# 👥 AUTHORSHIP ------------------------------------------------------

# Hlavný autor – z globálneho configu
author: "Roman Kazicka"

# Zoznam autorov – generuje skript
authors:
  - "Roman Kazicka"


# 🗂 CLASSIFICATION ---------------------------------------------------

# Nadradená kategória – môže doplniť používateľ
category: ""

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
tags: ["video","claude","gemini","higgsfield","runway","kling","porovnanie"]


# 🌍 LOCALIZATION -----------------------------------------------------

# Jazyk dokumentu – doplní skript podľa štruktúry
locale: "sk"


# 🕒 LIFECYCLE --------------------------------------------------------

# Dátum vytvorenia – generuje skript
created: "2026-12-05 10:51"

# Dátum poslednej úpravy – dopĺňa človek
modified: "2026-12-05 10:51"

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

# K000127 – AI video: porovnanie nástrojov (Claude, Gemini, Higgsfield, Runway, Kling a ďalší)

> **KNIFE** – Knowledge In Friendly Examples
> **Séria:** Systemic Thinking in IT & Digital Fabrication
> **Úroveň:** Intermediate
> **Tagy:** `video` `claude` `gemini` `higgsfield` `runway` `kling` `porovnanie`

:::caution In Progress
This article is being actively worked on. Content may be incomplete or subject to change.
:::

> Stav k 5. 12. 2026. Trh sa mení po týždňoch a zdroje si protirečia (najmä pri Sora a cenách Veo). Tabuľky sú orientačný prehľad, nie cenník.

## 🎯 Čo rieši (účel, cieľ)

Ktorý nástroj zvoliť na video? Tento KNIFE spája [K000125](../K000125-Video-s-Claude-Minikurz/index.md) (Claude) a [K000126](../K000126-Video-s-Gemini-Veo-Flow/index.md) (Gemini) s ostatnými možnosťami a dáva rozhodovacie pravidlo podľa typu videa.

## 🧩 Ako to rieši (princíp)

Najprv rozhodni **typ videa**, až potom nástroj:

1. **Video ako kód** (text, grafy, schémy, výučba): Claude + HyperFrames / Remotion / Manim, prípadne Claude Motion.
2. **Generatívne video** (cartoony, scény, atmosféra): Gemini/Veo/Flow, Kling, Runway, Sora, Seedance.
3. **Avatar s hlasom** (hovoriaca hlava): HeyGen a podobné.
4. **Agregátor** (viac modelov pod jedným účtom): Higgsfield.

### Porovnanie

| Nástroj | Typ | Vstup | Silná stránka | Slabá stránka | Cena (orientačne) |
|---|---|---|---|---|---|
| **Claude** (HyperFrames, Remotion, Manim) | video ako kód | Claude Code, terminál | opakovateľné, verzovateľné, presné texty a grafy | nekreslí postavy ani realistické scény; vyšší technický vstup | plán Claude + licencia Remotion pri väčšej firme |
| **Claude Motion** | video ako kód | claude.ai | bez inštalácie | beta, len Team/Enterprise | súčasť plánu |
| **Gemini / Veo / Flow** | generatívne | prehliadač | priamočiare, zvuk v cene, dobré pre cartoony | konzistencia postáv, meniace sa modely | Plus 4,99 / Pro 19,99 / Ultra od 99,99 USD mesačne + kredity (neoverené) |
| **Higgsfield** | agregátor modelov | web, MCP | viac modelov (napr. Seedance 2.5) na jednom mieste | cenu a kvalitu určujú podkladové modely | 10 s klip Seedance 2.5: 70 kreditov (720p), 160 (1080p) podľa dodávateľa |
| **Runway** | generatívne + nástroje na strih | web, MCP | profesionálny toolkit | drahší | MCP v pláne Pro (nov. 2026) |
| **Kling** | generatívne | web | recenzie ho často radia na najlepší pomer cena/kvalita | menej zdrojov k firemnému použitiu | od cca 7–10 USD mesačne, free tier s dennými kreditmi |
| **Sora (OpenAI)** | generatívne | web | – | stav nejasný: zdroje uvádzajú ukončenie (marec 2026) aj dobiehanie do septembra 2026 | over u OpenAI |
| **HeyGen** | avatary | web, MCP | hovoriaci avatar, preklady | nie je na scény | podľa plánu |

Zdroje sa líšia v hodnotení kvality; jeden test z júna 2026 radí Kling pred Veo 3.1 a Sora 2 Pro, iné zdroje uprednostňujú Veo pre filmový dojem. Nepovažuj to za rozsudok, urob si **vlastný skúšobný klip** s tvojou postavou.

## 🧪 Ako to použiť (aplikácia)

### Rozhodovacie pravidlo

| Potrebuješ | Zvoľ |
|---|---|
| kreslené klipy, rýchlo, bez inštalácie | Gemini / Flow ([K000126](../K000126-Video-s-Gemini-Veo-Flow/index.md)) |
| vysvetľovacie video so schémami, grafmi, presným textom | Claude + HyperFrames ([K000125](../K000125-Video-s-Claude-Minikurz/index.md)) |
| veľa variantov z viacerých modelov | Higgsfield |
| lacný pokus s dobrou kvalitou | Kling (vyskúšaj free tier) |
| profesionálny strih a kontrola | Runway |
| hovoriaca hlava, preklady | HeyGen |

### Kombinácia (často najlepšia)

1. Scenár a titulky: **Claude**.
2. Klipy: **Gemini/Flow** alebo iný generatívny model.
3. Hlas po slovensky: ElevenLabs alebo iný TTS.
4. Strih a spojenie: **FFmpeg** (príkazy napíše Claude).

### Test na 30 minút

Zober jednu scénu (8 s, tá istá postava), vygeneruj ju v dvoch-troch nástrojoch a porovnaj: vzhľad postavy, zvuk, počet pokusov do použiteľného výsledku, spotrebu kreditov. Výsledok si zapíš do tabuľky; to je tvoj skutočný cenník.

### Čo pri porovnaní sledovať

Cena za **použiteľnú** minútu (nie za vygenerovanú), konzistencia postavy, slovenčina v hlase, licencia na komerčné použitie, kam putujú nahraté podklady, označovanie AI obsahu (EU AI Act, čl. 50).

## ✅ Hodnota / Zhrnutie

- Neexistuje jeden víťaz; **typ videa určuje nástroj**.
- Pre cartoony teraz: Gemini/Flow ako východisko, Kling a Higgsfield ako alternatívy na test.
- Claude ostáva najlepší na scenár, kód-videá, titulky a strih.
- Tento prehľad zastará rýchlo; pri zmene sprav revíziu a zapíš dátum.

## Zdroje

[1] https://dev.to/serenitiesai/best-ai-video-generator-2026-sora-vs-veo-3-vs-kling-vs-runway-full-comparison-4hcp

[2] https://blockchain.news/news/ai-video-generators-2026-comparison-tested

[3] https://dupple.com/learn/best-ai-video-generators

[4] https://higgsfield.ai/blog/Generate-AI-Videos-From-Claude-with-Higgsfield-MCP

[5] https://pctechmag.com/2026/11/what-an-mcp-video-node-actually-does/

[6] https://toyboxai.io/blog/veo-3-pricing/

<!-- body:start -->

<!-- nav:knifes -->
> [⬅ KNIFES – Prehľad](../knifes_overview/KNIFE_Overview_Blog.md) • [Zoznam](../knifes_overview/KNIFE_Overview_List.md) • [Detaily](../knifes_overview/KNIFE_Overview_Details.md)
