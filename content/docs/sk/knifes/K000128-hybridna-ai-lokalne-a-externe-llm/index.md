---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-12-10T20:14:49.698647+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript
id: "K000128"

# Unikátne UUID – generuje skript
guid: "267c670b-c4d4-4af6-834d-8206513effd1"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "knife"

# Názov zápisu – dopĺňa používateľ
title: "K000128 – Hybridná AI: lokálne a externé LLM (Ollama, LM Studio, OpenCode)"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Ako skombinovať lokálne modely (Ollama, LM Studio, OpenCode) s veľkými externými LLM, kde ich hostovať a čo to stojí."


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
tags: ["knife", "ai", "llm", "ollama", "architecture", "guide"]


# 🌍 LOCALIZATION -----------------------------------------------------

# Jazyk dokumentu – doplní skript podľa štruktúry
locale: "sk"


# 🕒 LIFECYCLE --------------------------------------------------------

# Dátum vytvorenia – generuje skript
created: "2026-12-10 21:14"

# Dátum poslednej úpravy – dopĺňa človek
modified: "2026-12-10 21:14"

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
copyright: "© 2026 Roman Kazicka"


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

# K000128 – Hybridná AI: lokálne a externé LLM (Ollama, LM Studio, OpenCode)

> **KNIFE** – Knowledge In Friendly Examples
> **Séria:** Systemic Thinking in IT & Digital Fabrication
> **Úroveň:** Intermediate
> **Tagy:** `ai` `llm` `ollama` `architecture`

:::caution In Progress
Postupy a čísla sú prevzaté zo zdrojov k 10. 12. 2026. Príkazy neboli spustené a modely neboli zmerané.
:::

## 🎯 Čo rieši

Veľké modely cez API sú najschopnejšie, ale údaje idú von a platí sa za každé použitie. Lokálne modely držia údaje doma, ale potrebujú pamäť a grafickú kartu. Netreba si vybrať jedno.

## 🧩 Ako to rieši

![Diagram hybridnej AI: vývoj, prevádzka a dva druhy modelov](./img/hybrid-ai.png)

| Nástroj | Na čo je |
|---|---|
| Ollama | spúšťa modely lokálne, ovláda sa z terminálu, poskytuje API |
| LM Studio | to isté s grafickým rozhraním, vhodné na skúšanie |
| OpenCode | programátorský agent v termináli, vie použiť lokálny aj externý model |
| Qwen 4 35B-A3B | otvorený model (Apache 2.0), na Ollama 36 až 37 GB |

**Pravidlo smerovania:** citlivé údaje spracuje lokálny model, ťažké úlohy bez citlivých údajov veľký externý.

## 🧪 Ako to použiť

### OpenCode s lokálnym modelom

Prevzaté zo zdroja, nespustené:

```bash
ollama pull qwen4:35b-a3b
ollama launch opencode
```

Dokumentácia Ollama žiada pre OpenCode kontext **aspoň 64k**. Niektoré návody uvádzajú 32K.

### Hardvér

Model s 36 GB sa nezmestí do počítača s 32 GB pamäte ani celý do grafickej karty s 24 GB.

### Hostovanie (príklad: Hetzner)

Orientačne, stav k 10. 12. 2026, mesačne:

| Server | Grafická pamäť | Cena |
|---|---|---|
| GEX45 | 24 GB | 214 € plus DPH 23 % (49,22 €), spolu 263,22 €; zriadenie 209 € plus DPH 23 % (48,07 €), spolu 257,07 € |
| GEX63 | 96 GB | 999 € plus DPH 23 % (229,77 €), spolu 1 228,77 €; zriadenie v rovnakej výške |

### API namiesto servera

Odhad na 1 000 otázok, pri jednej otázke 4 000 vstupných a 500 výstupných tokenov, bez DPH:

| Model | Cena za milión tokenov (vstup / výstup) | 1 000 otázok |
|---|---|---|
| Claude Haiku 5.5 | 0,10 / 0,50 USD | asi 0,65 USD |
| Claude Sonnet 5.5 | 2 / 10 USD | asi 13 USD |
| Claude Opus 5.5 | 4 / 20 USD | asi 26 USD |
| qwen3.6-35b-a3b, Scaleway (EÚ), sekundárny zdroj | 0,25 / 1,50 € | asi 1,75 € |

Pri týchto predpokladoch sa menší GPU server vyrovná modelu triedy Sonnet až rádovo pri 15 až 20 tisícoch otázok mesačne, lacným modelom pri státisícoch. Porovnanie neberie do úvahy rozdiel v kvalite ani čas na správu.

## ✅ Hodnota / Zhrnutie

1. Začni s API a malým serverom bez GPU.
2. Lokálny model skús na vlastnom počítači na úlohách s citlivými údajmi.
3. Model volaj cez jedno rozhranie, aby sa dal vymeniť.
4. GPU server si prenajmi, až keď to vychádza z nameranej spotreby alebo to vyžaduje ochrana údajov.

## Zdroje

- [Ollama: qwen4](https://ollama.com/library/qwen4)
- [Ollama: integrácia s OpenCode](https://docs.ollama.com/integrations/opencode)
- [Hetzner: GPU servery](https://www.hetzner.com/dedicated-rootserver/matrix-gpu/)
- [Claude: cenník API](https://platform.claude.com/docs/en/about-claude/pricing)
- [Porovnanie európskych AI API](https://emit-solution.com/en/blog/eu-hosted-ai-api-comparison)
- [Scaleway Generative APIs: modely a ceny](https://optinest.de/ai-infrastructure/providers/inference-apis/scaleway-generative-apis-models-prices-and-data-processing)

<!-- body:start -->

<!-- nav:knifes -->
> [⬅ KNIFES – Prehľad](../knifes_overview/KNIFE_Overview_Blog.md) • [Zoznam](../knifes_overview/KNIFE_Overview_List.md) • [Detaily](../knifes_overview/KNIFE_Overview_Details.md)
---
