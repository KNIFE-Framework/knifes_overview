---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-12-05T09:59:15.492670+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript
id: "K000125"

# Unikátne UUID – generuje skript
guid: "55147867-3066-424e-84ce-abcae2239303"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "knife"

# Názov zápisu – dopĺňa používateľ
title: "K000125 – Making videos with Claude: a practical mini-course"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Two paths for making video with Claude (video as code vs. generative video), tools, workflow, risks and exercises."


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
tags: ["claude","video","claude-code","hyperframes","remotion","mcp"]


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

# K000125 – Making videos with Claude: a practical mini-course

> **KNIFE** – Knowledge In Friendly Examples
> **Series:** Systemic Thinking in IT & Digital Fabrication
> **Level:** Intermediate
> **Tags:** `claude` `video` `claude-code` `hyperframes` `remotion` `mcp`

:::caution In Progress
This article is being actively worked on. Content may be incomplete or subject to change.
:::

> State as of 5 Dec 2026. This field changes week by week. Verify prices, plans and commands before use. Commands are taken from the sources and were not run here.

## 🎯 What it solves

You want to make a video and wonder whether to use Claude. The answer depends on **what kind of video** you need. This KNIFE gives you a map of the paths, a workflow and the risks. The author's practical conclusion: for cartoon videos Claude is more complicated than Gemini, see [K000126](../K000126-Video-with-Gemini-Veo-Flow/index.md) and the comparison [K000127](../K000127-AI-Video-Tool-Comparison/index.md).

## 🧩 How it solves it

Claude either **writes the video as code** or **directs someone else's video model**. These are two different crafts.

| | Video as code | Generative video |
|---|---|---|
| Who draws the image | Renderer (browser, Python, FFmpeg) | External AI model |
| Strong at | text, charts, diagrams, UI, teaching | realistic scenes, people, atmosphere |
| Repeatability | high | low |
| Edits | change one line | new attempt |
| You pay for | Claude plan, possibly a tool licence | vendor credits on top |

### Technology map

| Path | Tool | Where | Requirement | Suited for |
|---|---|---|---|---|
| A | Claude Motion (beta) | claude.ai | Team / Enterprise | short explainers, animated charts |
| A | HyperFrames connector | claude.ai | connector enabled | motion graphics without installing |
| B | HyperFrames | Claude Code | Node.js 22+, FFmpeg | HTML/CSS videos |
| B | Remotion | Claude Code | Node.js, licence depends on company size | templates, video series |
| B | Manim | Claude Code | Python, FFmpeg | maths, algorithms |
| C | HeyGen / Runway / Higgsfield (MCP) | claude.ai and Claude Code | account and credits | avatars, generative clips |
| D | FFmpeg, TTS | Claude Code / sandbox | – | editing, audio, subtitles |

## 🧪 How to use it

### Module A – claude.ai (no installation)

- **Claude Motion:** beta on Team and Enterprise plans; on Enterprise the owner must enable it [1]. Free, Pro, Max and Ultra do not have it according to the price list [2]. It animates text, charts, shapes and images with code; it does not produce realistic footage or people. Export is MP4 [1]. Steps: Output → Motion → state the audience, where it will play and the length, and attach your material.
- **HyperFrames connector:** listed in Claude's connector directory; it builds animated slides, explainers and motion graphics from HTML [3]. The page gives no account requirements or price, so verify before connecting.
- **Running code in chat:** if your environment can run code, Claude can assemble simple MP4s with a script and FFmpeg (assumption, verify in your setup).

### Module B – Claude Code (video as code)

**HyperFrames** – open source (Apache 2.0), renders HTML to MP4; needs Node.js 22+ and FFmpeg [4].

```bash
claude plugin marketplace add heygen-com/hyperframes
claude plugin install hyperframes@hyperframes

npx hyperframes init my-video
cd my-video
npx hyperframes preview
npx hyperframes render
```

**Remotion** – videos in React, official procedure [5]:

```bash
npx create-video@latest --yes --blank my-video
cd my-video
npx remotion skills add
npm run dev
# in a second terminal, in the same folder:
claude
```

Licence: free for individuals, organisations up to 3 people and non-profits [6]. Larger companies need a company licence; from 25 USD per seat per month for creators, and 0.01 USD per render with a 100 USD monthly minimum for automation [7].

**Manim** – a Python library for maths and teaching animations (MIT) [8]. Community skills and plugins exist for Claude Code [9]; they come from third parties, so read their contents before installing.

### Module C – generative video via MCP

| Service | Connection | Note |
|---|---|---|
| Higgsfield | `https://mcp.higgsfield.ai/mcp` | per the vendor, a 10 s Seedance 2.5 clip: 70 credits (720p), 160 (1080p) [10] |
| HeyGen | `https://mcp.heygen.com/mcp/v1/` | avatars; figure from a third-party comparison [11] |
| Runway | Runway MCP | reported in the Pro plan as of Nov 2026 [12] |

In claude.ai: add a custom connector, paste the URL, sign in. In Claude Code [12]:

```bash
claude mcp add --transport http higgsfield https://mcp.higgsfield.ai/mcp
```

### Module D – audio, subtitles, editing

- **Slovak voice:** ElevenLabs lists Slovak, e.g. in the Multilingual v2 model [13].
- **Editing and joining:** FFmpeg; Claude writes the commands and runs them in Claude Code.
- **Subtitles:** save them as `.srt` next to the video; easier to fix than burned-in ones.

### Workflow (valid for every path)

1. **Brief:** audience, goal, length, format (16:9 / 9:16).
2. **Script:** a scene table – time, image, text, voice.
3. **Preview:** 3–4 still frames of the busiest moments.
4. **Render:** only after the preview is approved.
5. **Check:** readability on mobile, diacritics, facts, rights to music and images.
6. **Versioning:** script `.md`, source code and assets in Git.

Prompt template:

```text
Create a video.
Audience: <who>
Goal: after watching, the viewer <knows / does what>
Length: <s>   Format: <16:9 | 9:16>
Tool: <HyperFrames | Remotion | Manim | Motion>
Material: <files>
Style: <colours, font, pace>
First give me a scene-by-scene script and 3 preview frames.
Render only after my approval. Do not invent numbers or quotes.
```

### Exercises

| # | Task | Done when |
|---|---|---|
| 1 | 20 s subtitle video: 3 sentences, 1 diagram | MP4 plays, diacritics are correct |
| 2 | Animated chart from your own CSV | numbers match the source |
| 3 | 60 s explainer "systemic vs. systematic thinking" with a Slovak voice | image and voice are in sync |
| 4 | The same video in 9:16 | text is not cropped |
| 5 | 1 generative clip as an intro | you know the cost of one attempt |

Recommended order: **HyperFrames → voice and subtitles → only then paid generative models.** Choose Remotion if you already work in React or need large series from templates.

### Risks and rules

- **EU AI Act, Art. 50:** transparency obligations apply from 2 Aug 2026; whoever publishes a deepfake must disclose it [14]. Check your specific case with a lawyer.
- **Bank / regulated environment:** cloud connectors send your material to a third party. Without data classification and vendor approval, do not put internal material there (recommendation).
- **Licences:** check Remotion, music, fonts, voices and images.
- **Third-party skills and plugins:** this is someone else's code and instructions; review them first.

### How to judge an advertised "crash course"

Before paying, ask: which tool does it teach, and is it code or generative video? What does one finished minute cost, including discarded attempts? Which plans and extra credits do I need? Which month are the lessons from? Can I see the whole demo video, not just a highlight reel? Does it cover licences and AI-content labelling?

## ✅ Summary

- Claude is strong when you can **express the video as code** (text, charts, diagrams, teaching) and want repeatability and versioning in Git.
- For cartoon characters and realistic scenes Claude does not draw video itself; it only directs another model, and you pay extra credits.
- The entry cost is higher (Node.js, FFmpeg, terminal); see the alternative in [K000126](../K000126-Video-with-Gemini-Veo-Flow/index.md).

## Sources

[1] https://support.claude.com/en/articles/17454997-get-started-with-claude-motion

[2] https://claude.com/pricing

[3] https://claude.com/connectors/hyperframes-heygen

[4] https://raw.githubusercontent.com/heygen-com/hyperframes/89edb0af0059fc599ec7b17c1078ab49a46d9da2/README.md

[5] https://www.remotion.dev/docs/ai/claude-code

[6] https://www.remotion.dev/docs/license/faq

[7] https://www.remotion.dev/docs/license/pricing

[8] https://skills.sh/smithery/ai/manim

[9] https://www.claudepluginhub.com/plugins/yusuke710-manim-skill

[10] https://higgsfield.ai/blog/Generate-AI-Videos-From-Claude-with-Higgsfield-MCP

[11] https://novoads.ai/en/blog/best-ai-video-mcp-servers

[12] https://pctechmag.com/2026/11/what-an-mcp-video-node-actually-does/

[13] https://elevenlabs.io/docs/help-center/other/what-languages-do-you-support

[14] https://basebox.ai/en/guides/ai-transparency-obligations-article-50

<!-- body:start -->

<!-- nav:knifes -->
> [⬅ KNIFES – Overview](../knifes_overview/KNIFE_Overview_Blog.md) • [List](../knifes_overview/KNIFE_Overview_List.md) • [Details](../knifes_overview/KNIFE_Overview_Details.md)
