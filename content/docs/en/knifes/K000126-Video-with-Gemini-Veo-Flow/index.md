---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-12-05T09:59:15.524044+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript
id: "K000126"

# Unikátne UUID – generuje skript
guid: "b3dc8da6-808f-489c-925a-d0684c845ba8"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "knife"

# Názov zápisu – dopĺňa používateľ
title: "K000126 – Video with Gemini: Veo, Flow and the Gemini app"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "The straightforward path to short cartoon clips with Gemini, Veo and Flow: entry points, indicative prices, workflow and risks."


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
locale: "en"


# 🕒 LIFECYCLE --------------------------------------------------------

# Dátum vytvorenia – generuje skript
created: "2026-12-05 10:59"

# Dátum poslednej úpravy – dopĺňa človek
modified: "2026-12-05 10:59"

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

# K000126 – Video with Gemini: Veo, Flow and the Gemini app (the straightforward path for cartoons)

> **KNIFE** – Knowledge In Friendly Examples
> **Series:** Systemic Thinking in IT & Digital Fabrication
> **Level:** Beginner
> **Tags:** `gemini` `veo` `flow` `video` `cartoon` `google-ai`

:::caution In Progress
This article is being actively worked on. Content may be incomplete or subject to change.
:::

> State as of 5 Dec 2026. Models, names and prices change week by week. The figures below come from third-party web sources (Sept–Nov 2026) and were not verified on Google's pages. Check them before paying.

## 🎯 What it solves

You need to produce **short cartoon clips** quickly and do not want to install Node.js or FFmpeg or deal with MCP. Gemini is the straightforward path: write a prompt (or upload an image of your character) and get a finished clip. No code or terminal needed. For the comparison with Claude see [K000125](../K000125-Video-with-Claude-Minicourse/index.md).

## 🧩 How it solves it

Here Gemini is a **generative model**: image and sound are produced by the model, not by code. Google offers it through three entry points:

| Entry point | For whom | Note |
|---|---|---|
| **Gemini app** (gemini.google.com) | quick clips from a prompt | requires a paid Google AI plan (Plus / Pro / Ultra) |
| **Flow** (Google) | several clips, scenes, character continuity | credits; sources report 50 free credits per day, and at peak times video may be blocked for free accounts |
| **Gemini API / Vertex AI** | automation, applications | pay per second of video |

**Model names keep changing.** Autumn 2026 sources say that in the app Veo 3.1 is replaced by a newer model, Gemini Omni; another source still lists Veo 3.1 in Flow and the Ultra plan. The conflict could not be resolved. Check which model the app offers you.

### Indicative figures (unverified)

- Plans (US): Plus 4.99 USD, Pro 19.99 USD, Ultra 99.99 or 199.99 USD per month; each has a different Flow credit allowance [1].
- Flow credits: Veo 3.1 Lite 10, Fast 20, Quality 100 credits per clip (half for Ultra on Lite and Fast) [1][2].
- API, per second with audio: Veo 3.1 about 0.40 USD (720p/1080p), Fast 0.10–0.12 USD, Lite 0.05–0.08 USD [1][3]. Source [3] says the `veo-3.1-generate-preview` model is due to shut down on 22 Oct 2026 and be replaced by Gemini Omni 1.1 Flash (about 0.10 USD/s at 720p). Verify on ai.google.dev.

## 🧪 How to use it

Steps for a cartoon clip:

1. **Character:** generate or upload an image of the main character (one reference, one style).
2. **Script:** write 4–8 s scenes: what happens, camera, sound/line.
3. **Clip prompt:** one scene = one prompt; repeat the character and style description in each.
4. **Cheap trial first:** Lite/Fast first, Quality only for the final version.
5. **Joining:** assemble clips in an editor or with FFmpeg (Claude can write that for you).
6. **Check:** diacritics in subtitles, rights, AI-content labelling.

Prompt template:

```text
Style: 2D cartoon, thick outlines, flat colours, no photorealism.
Character: <description, identical in every scene>
Scene (8 s): <what happens>
Camera: <static | slow shot | ...>
Sound: <music / effects / line in Slovak>
No text in the image.
```

### Practical tips

- **Character consistency** is the weakest point of every generative model. Use the same reference and the same description.
- **Text in the image** is often wrong; add subtitles during editing.
- **Slovak voice:** check whether the model pronounces the line correctly; otherwise add the voice separately (e.g. ElevenLabs, see [K000125](../K000125-Video-with-Claude-Minicourse/index.md)).
- **Every attempt costs credits,** count the discarded clips too.

### Risks

- EU AI Act, Art. 50: label AI content, disclose deepfakes; check your specific case with a lawyer.
- Do not upload internal or sensitive material to the cloud (bank, clients).
- Read Google's licence terms for commercial use before publishing.

## ✅ Summary

- For **cartoons and short clips** Gemini/Flow is the shortest path: no installation, one prompt, a finished clip with sound.
- The cost is in credits and subscription, not in setup time.
- Weak spots: character consistency, clip length, uncertain model name and price.

## Sources

[1] https://toyboxai.io/blog/veo-3-pricing/

[2] https://www.buildfastwithai.com/blogs/google-veo-3-1-ai-video-generator

[3] https://apidog.com/blog/gemini-omni-1-1-flash-pricing/

[4] https://aibusinessweekly.net/p/google-gemini-video

[5] https://ai.google.dev/gemini-api/docs/pricing

<!-- body:start -->

<!-- nav:knifes -->
> [⬅ KNIFES – Overview](../knifes_overview/KNIFE_Overview_Blog.md) • [List](../knifes_overview/KNIFE_Overview_List.md) • [Details](../knifes_overview/KNIFE_Overview_Details.md)
