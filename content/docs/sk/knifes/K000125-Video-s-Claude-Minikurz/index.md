---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-12-05T09:51:55.976627+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript
id: "K000125"

# Unikátne UUID – generuje skript
guid: "4f7d52ef-8412-47ba-83bf-792e72287e88"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "knife"

# Názov zápisu – dopĺňa používateľ
title: "K000125 – Tvorba videí s Claude: praktický minikurz"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Dve cesty tvorby videa s Claude (video ako kód vs. generatívne video), nástroje, postup, riziká a cvičenia."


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

# K000125 – Tvorba videí s Claude: praktický minikurz

> **KNIFE** – Knowledge In Friendly Examples
> **Séria:** Systemic Thinking in IT & Digital Fabrication
> **Úroveň:** Intermediate
> **Tagy:** `claude` `video` `claude-code` `hyperframes` `remotion` `mcp`

:::caution In Progress
This article is being actively worked on. Content may be incomplete or subject to change.
:::

> Stav k 5. 12. 2026. Táto oblasť sa mení po týždňoch. Ceny, plány a príkazy si pred použitím over. Príkazy sú prevzaté zo zdrojov, neboli tu spustené.

## 🎯 Čo rieši (účel, cieľ)

Chceš urobiť video a premýšľaš, či na to použiť Claude. Odpoveď závisí od toho, **aké video** chceš. Tento KNIFE ti dá mapu ciest, postup a riziká. Praktický záver autora: pre kreslené/cartoon videá je Claude komplikovanejší než Gemini, pozri [K000126](../K000126-Video-s-Gemini-Veo-Flow/index.md) a porovnanie [K000127](../K000127-AI-Video-Porovnanie-Nastrojov/index.md).

## 🧩 Ako to rieši (princíp)

Claude **píše video ako kód** alebo **diriguje cudzí video model**. Sú to dve rôzne remeslá.

| | Video ako kód | Generatívne video |
|---|---|---|
| Kto kreslí obraz | Renderer (prehliadač, Python, FFmpeg) | Externý AI model |
| Silné v | text, grafy, schémy, UI, výučba | realistické scény, ľudia, atmosféra |
| Opakovateľnosť | vysoká | nízka |
| Úpravy | zmeníš jeden riadok | nový pokus |
| Platíš za | plán Claude, prípadne licenciu nástroja | navyše kredity dodávateľa |

### Mapa technológií

| Cesta | Nástroj | Kde | Podmienka | Vhodné na |
|---|---|---|---|---|
| A | Claude Motion (beta) | claude.ai | Team / Enterprise | krátke explainery, animované grafy |
| A | HyperFrames konektor | claude.ai | pripojenie konektora | motion grafika bez inštalácie |
| B | HyperFrames | Claude Code | Node.js 22+, FFmpeg | HTML/CSS videá |
| B | Remotion | Claude Code | Node.js, licencia podľa veľkosti firmy | šablóny, série videí |
| B | Manim | Claude Code | Python, FFmpeg | matematika, algoritmy |
| C | HeyGen / Runway / Higgsfield (MCP) | claude.ai aj Claude Code | účet a kredity | avatary, generatívne klipy |
| D | FFmpeg, TTS | Claude Code / sandbox | – | strih, zvuk, titulky |

## 🧪 Ako to použiť (aplikácia)

### Modul A – claude.ai (bez inštalácie)

- **Claude Motion:** beta na plánoch Team a Enterprise; na Enterprise ju musí zapnúť owner [1]. Free, Pro, Max a Ultra ju podľa cenníka nemajú [2]. Animuje text, grafy, tvary a obrázky kódom; nevytvára realistické zábery ani ľudí. Export je MP4 [1]. Postup: Output → Motion → napíš publikum, miesto prehrávania, dĺžku a prilož podklady.
- **HyperFrames konektor:** je v adresári konektorov Claude; tvorí animované slidy, explainery a motion grafiku z HTML [3]. Podmienky účtu a cenu stránka neuvádza – over pred pripojením.
- **Spúšťanie kódu v chate:** ak máš prostredie na spúšťanie kódu, Claude môže poskladať jednoduché MP4 skriptom a FFmpeg (predpoklad, over vo svojom nastavení).

### Modul B – Claude Code (video ako kód)

**HyperFrames** – open source (Apache 2.0), renderuje HTML na MP4; vyžaduje Node.js 22+ a FFmpeg [4].

```bash
claude plugin marketplace add heygen-com/hyperframes
claude plugin install hyperframes@hyperframes

npx hyperframes init my-video
cd my-video
npx hyperframes preview
npx hyperframes render
```

**Remotion** – videá v Reacte, oficiálny postup [5]:

```bash
npx create-video@latest --yes --blank my-video
cd my-video
npx remotion skills add
npm run dev
# v druhom termináli, v tom istom priečinku:
claude
```

Licencia: zadarmo pre jednotlivca, organizáciu do 3 ľudí a neziskovku [6]. Väčšie firmy potrebujú firemnú licenciu; pre tvorcov od 25 USD za miesto mesačne, pre automatizáciu 0,01 USD za render s minimom 100 USD mesačne [7].

**Manim** – Pythonová knižnica na matematické a výučbové animácie (MIT) [8]. Pre Claude Code existujú komunitné skills a pluginy [9]; sú od tretích strán, pred inštaláciou si prečítaj ich obsah.

### Modul C – generatívne video cez MCP

| Služba | Pripojenie | Poznámka |
|---|---|---|
| Higgsfield | `https://mcp.higgsfield.ai/mcp` | podľa dodávateľa 10 s klip Seedance 2.5: 70 kreditov (720p), 160 (1080p) [10] |
| HeyGen | `https://mcp.heygen.com/mcp/v1/` | avatary; údaj z porovnania tretej strany [11] |
| Runway | Runway MCP | k novembru 2026 uvádzaný v pláne Pro [12] |

V claude.ai: pridať vlastný konektor, vložiť URL, prihlásiť sa. V Claude Code [12]:

```bash
claude mcp add --transport http higgsfield https://mcp.higgsfield.ai/mcp
```

### Modul D – zvuk, titulky, strih

- **Hlas po slovensky:** ElevenLabs uvádza slovenčinu napr. v modeli Multilingual v2 [13].
- **Strih a spájanie:** FFmpeg; príkazy ti Claude napíše a v Claude Code aj spustí.
- **Titulky:** ulož ako `.srt` vedľa videa; ľahšie sa opravujú ako vypálené.

### Pracovný postup (platí pre všetky cesty)

1. **Brief:** publikum, cieľ, dĺžka, formát (16:9 / 9:16).
2. **Scenár:** tabuľka scén – čas, obraz, text, hlas.
3. **Náhľad:** 3–4 statické snímky najplnších momentov.
4. **Render:** až po schválení náhľadu.
5. **Kontrola:** čitateľnosť na mobile, diakritika, fakty, práva k hudbe a obrázkom.
6. **Verzovanie:** scenár `.md`, zdrojový kód a assety do Gitu.

Šablóna promptu:

```text
Vytvor video.
Publikum: <kto>
Cieľ: po zhliadnutí divák <čo vie / urobí>
Dĺžka: <s>   Formát: <16:9 | 9:16>
Nástroj: <HyperFrames | Remotion | Manim | Motion>
Podklady: <súbory>
Štýl: <farby, písmo, tempo>
Najprv mi daj scenár po scénach a 3 náhľadové snímky.
Renderuj až po mojom schválení. Nevymýšľaj čísla ani citáty.
```

### Cvičenia

| # | Úloha | Hotovo, keď |
|---|---|---|
| 1 | 20 s titulkové video: 3 vety, 1 schéma | MP4 sa prehrá, diakritika sedí |
| 2 | Animovaný graf z vlastného CSV | čísla súhlasia so zdrojom |
| 3 | 60 s explainer „systemické vs. systematické myslenie“ so slovenským hlasom | obraz a hlas sú synchrónne |
| 4 | To isté video v 9:16 | text nie je orezaný |
| 5 | 1 generatívny klip ako intro | vieš cenu jedného pokusu |

Odporúčané poradie: **HyperFrames → hlas a titulky → až potom platené generatívne modely.** Remotion vyber, ak už robíš v Reacte alebo potrebuješ veľké série zo šablón.

### Riziká a pravidlá

- **EU AI Act, čl. 50:** transparentnosť platí od 2. 8. 2026; kto zverejňuje deepfake, musí to priznať [14]. Konkrétny prípad over s právnikom.
- **Banka / regulované prostredie:** cloudové konektory posielajú podklady tretej strane. Bez klasifikácie dát a schválenia dodávateľa tam interné materiály nedávaj (odporúčanie).
- **Licencie:** over Remotion, hudbu, fonty, hlasy a obrázky.
- **Cudzie skills a pluginy:** je to cudzí kód a cudzie inštrukcie; najprv ich skontroluj.

### Ako posúdiť reklamný „rýchlokurz“

Pred platbou si vypýtaj odpovede: ktorý nástroj učí a je to kód alebo generatívne video? Koľko stojí minúta hotového videa vrátane zahodených pokusov? Aké plány a kredity musím mať navyše? Z ktorého mesiaca sú lekcie? Vidím celé ukážkové video, nielen zostrih? Rieši licencie a označovanie AI obsahu?

## ✅ Hodnota / Zhrnutie

- Claude je silný, keď video **vieš zapísať ako kód** (texty, grafy, schémy, výučba) a chceš opakovateľnosť a verzovanie v Gite.
- Na kreslené postavičky a realistické scény Claude sám video nekreslí; len diriguje cudzí model a platíš kredity navyše.
- Cena za vstup je vyššia (Node.js, FFmpeg, terminál), pozri alternatívu v [K000126](../K000126-Video-s-Gemini-Veo-Flow/index.md).

## Zdroje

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
> [⬅ KNIFES – Prehľad](../knifes_overview/KNIFE_Overview_Blog.md) • [Zoznam](../knifes_overview/KNIFE_Overview_List.md) • [Detaily](../knifes_overview/KNIFE_Overview_Details.md)
