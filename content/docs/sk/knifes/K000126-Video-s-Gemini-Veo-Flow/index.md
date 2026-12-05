---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-12-05T09:51:56.008733+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript
id: "K000126"

# Unikátne UUID – generuje skript
guid: "4ee3d726-1844-444d-8a6f-30d06a8af795"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "knife"

# Názov zápisu – dopĺňa používateľ
title: "K000126 – Video s Gemini: Veo, Flow a Gemini app"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Priamočiara cesta na krátke cartoon klipy cez Gemini, Veo a Flow: vstupy, orientačné ceny, postup a riziká."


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
tags: ["gemini","veo","flow","video","cartoon"]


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

# K000126 – Video s Gemini: Veo, Flow a Gemini app (priamočiara cesta pre cartoony)

> **KNIFE** – Knowledge In Friendly Examples
> **Séria:** Systemic Thinking in IT & Digital Fabrication
> **Úroveň:** Beginner
> **Tagy:** `gemini` `veo` `flow` `video` `cartoon` `google-ai`

:::caution In Progress
This article is being actively worked on. Content may be incomplete or subject to change.
:::

> Stav k 5. 12. 2026. Modely, názvy aj ceny sa menia po týždňoch. Čísla nižšie pochádzajú z webových zdrojov tretích strán (sept.–nov. 2026), neboli overené na stránkach Google. Pred platbou ich over.

## 🎯 Čo rieši (účel, cieľ)

Potrebuješ rýchlo vyrobiť **krátke kreslené (cartoon) klipy** a nechceš inštalovať Node.js, FFmpeg ani riešiť MCP. Gemini je pre tento účel priamočiara cesta: napíšeš prompt (alebo nahráš obrázok postavy) a dostaneš hotový klip. Kód ani terminál nepotrebuješ. Porovnanie s Claude pozri v [K000125](../K000125-Video-s-Claude-Minikurz/index.md).

## 🧩 Ako to rieši (princíp)

Gemini je tu **generatívny model**: obraz aj zvuk vznikajú v modeli, nie z kódu. Google ho ponúka v troch vstupoch:

| Vstup | Pre koho | Poznámka |
|---|---|---|
| **Gemini app** (gemini.google.com) | rýchle klipy z promptu | vyžaduje platený plán Google AI (Plus / Pro / Ultra) |
| **Flow** (Google) | viac klipov, scény, kontinuita postáv | kredity; podľa zdrojov 50 voľných kreditov denne, v špičke môže byť video pre free účty zablokované |
| **Gemini API / Vertex AI** | automatizácia, aplikácie | platba za sekundu videa |

**Názvy modelov sa menia.** Zdroje z jesene 2026 uvádzajú, že v aplikácii Veo 3.1 nahrádza novší model Gemini Omni; iný zdroj uvádza Veo 3.1 stále vo Flow a v pláne Ultra. Rozpor sa nepodarilo vyriešiť. Pozri v aplikácii, aký model ti ponúka.

### Orientačné čísla (neoverené)

- Plány (USA): Plus 4,99 USD, Pro 19,99 USD, Ultra 99,99 alebo 199,99 USD mesačne; každý má iný balík kreditov do Flow [1].
- Kredity vo Flow: Veo 3.1 Lite 10, Fast 20, Quality 100 kreditov za klip (pre Ultra polovica pri Lite a Fast) [1][2].
- API, za sekundu s audiom: Veo 3.1 asi 0,40 USD (720p/1080p), Fast 0,10–0,12 USD, Lite 0,05–0,08 USD [1][3]. Zdroj [3] uvádza, že model `veo-3.1-generate-preview` sa má ukončiť 22. 10. 2026 a nahradiť modelom Gemini Omni 1.1 Flash (okolo 0,10 USD/s pri 720p). Over na ai.google.dev.

## 🧪 Ako to použiť (aplikácia)

Postup na cartoon klip:

1. **Postava:** vygeneruj alebo nahraj obrázok hlavnej postavy (jedna referencia, rovnaký štýl).
2. **Scenár:** rozpíš 4–8 s scén: čo sa deje, kamera, zvuk/replika.
3. **Prompt na klip:** jedna scéna = jeden prompt; v každom opakuj popis postavy a štýlu.
4. **Skúška lacným modelom:** najprv Lite/Fast, finálnu verziu až potom v Quality.
5. **Spojenie:** klipy zlož v strihovom programe alebo FFmpeg (to ti vie napísať aj Claude).
6. **Kontrola:** diakritika v titulkoch, práva, označenie AI obsahu.

Šablóna promptu:

```text
Štýl: 2D cartoon, hrubé kontúry, plné farby, bez fotorealizmu.
Postava: <popis, rovnaký v každej scéne>
Scéna (8 s): <čo sa deje>
Kamera: <statická | pomalý záber | ...>
Zvuk: <hudba / efekty / replika po slovensky>
Bez textu v obraze.
```

### Tipy z praxe

- **Konzistencia postavy** je najslabšie miesto všetkých generatívnych modelov. Používaj tú istú referenciu a rovnaký opis.
- **Text v obraze** býva chybný, titulky dopĺňaj až pri strihu.
- **Slovenský hlas:** over, či model repliku vysloví správne; inak hlas pridaj samostatne (napr. ElevenLabs, pozri [K000125](../K000125-Video-s-Claude-Minikurz/index.md)).
- **Každý pokus stojí kredity,** počítaj aj zahodené klipy.

### Riziká

- EU AI Act, čl. 50: AI obsah označ, deepfaky priznaj; konkrétny prípad s právnikom.
- Nenahrávaj do cloudu interné ani citlivé podklady (banka, klienti).
- Licenčné podmienky Google pre komerčné použitie si prečítaj pred zverejnením.

## ✅ Hodnota / Zhrnutie

- Pre **cartoony a krátke klipy** je Gemini/Flow najkratšia cesta: žiadna inštalácia, jeden prompt, hotový klip so zvukom.
- Náklad je v kreditoch a predplatnom, nie v čase na nastavenie.
- Slabé miesta: konzistencia postáv, dĺžka klipu, neistý názov a cena modelu.

## Zdroje

[1] https://toyboxai.io/blog/veo-3-pricing/

[2] https://www.buildfastwithai.com/blogs/google-veo-3-1-ai-video-generator

[3] https://apidog.com/blog/gemini-omni-1-1-flash-pricing/

[4] https://aibusinessweekly.net/p/google-gemini-video

[5] https://ai.google.dev/gemini-api/docs/pricing

<!-- body:start -->

<!-- nav:knifes -->
> [⬅ KNIFES – Prehľad](../knifes_overview/KNIFE_Overview_Blog.md) • [Zoznam](../knifes_overview/KNIFE_Overview_List.md) • [Detaily](../knifes_overview/KNIFE_Overview_Details.md)
