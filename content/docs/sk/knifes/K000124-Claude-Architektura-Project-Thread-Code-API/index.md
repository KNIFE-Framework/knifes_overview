---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-11-27T22:06:07.397388+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript
id: "K000124"

# Unikátne UUID – generuje skript
guid: "77b68cd8-d439-42e9-a869-2382f2626fcc"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "knife"

# Názov zápisu – dopĺňa používateľ
title: "K000124 – Claude od Chatu po API: Project, Thread, Code a enterprise roly (vrátane Kernaro AI)"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Mapa vrstiev Claude (Chat, Cowork, Code, Project, Thread, Agent SDK, Managed Agents), porovnanie s Gemini a OpenAI a premietnutie do enterprise rolí vrátane analógie so Sparx Kernaro AI pre Enterprise Architect."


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
priority: "medium"

# Tagy – odporúča sa 2–6 tagov.
# Typy tagov:
#   - rámce: knife, 7ds, sdlc, q12
#   - účel: tutorial, guide, pattern, case-study
#   - téma: git, backup, ai, communication
#   - úroveň: beginner, intermediate, advanced
tags: ["claude","claude-code","projects","mcp","agents","enterprise-architecture","kernaro","sparx-ea"]


# 🌍 LOCALIZATION -----------------------------------------------------

# Jazyk dokumentu – doplní skript podľa štruktúry
locale: "sk"


# 🕒 LIFECYCLE --------------------------------------------------------

# Dátum vytvorenia – generuje skript
created: "2026-11-27 23:06"

# Dátum poslednej úpravy – dopĺňa človek
modified: "2026-11-27 23:06"

# Stav dokumentu – default "backlog"
status: "done"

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

# K000124 – Claude od Chatu po API: Project, Thread, Code a enterprise roly (vrátane Kernaro AI)

> **KNIFE** – Knowledge In Friendly Examples
> **Séria:** Systemic Thinking in IT & Digital Fabrication
> **Úroveň:** Intermediate
> **Tagy:** `claude` `claude-code` `projects` `mcp` `agents` `enterprise-architecture` `kernaro` `sparx-ea`

## 🎯 Čo rieši (účel, cieľ)

Pojmy okolo Claude sa prekrývajú: Chat, Cowork, Claude Code, Project, Thread, Agent SDK, Managed Agents. V enterprise tíme potom nie je jasné, **kto čo používa** a kde sa zastavuje zodpovednosť jednej vrstvy a začína ďalšia.

Tento KNIFE dáva jednu mapu v piatich vrstvách, stručné porovnanie s Gemini a OpenAI a premietnutie do enterprise rolí. Ako analógiu z architektonického sveta používa **Sparx Kernaro AI**, AI vrstvu nad modelmi v Enterprise Architect (inštalácia hubu: [K000121](../K000121-Kernaro-AI-Hub/index.md)).

Stav informácií: 25. 11. 2026. Viaceré funkcie sú v beta a menia sa.

## 🧩 Ako to rieši (princíp)

![Koncepčná architektúra Claude](./img/claude-architecture.png)

### 1. Hierarchia: Project → Chat alebo Thread

Existujú dve generácie projektov.

| | Klasický Project | Nový Project (beta) |
|---|---|---|
| Podstata | priečinok: inštrukcie, súbory, pamäť | trvalá konverzácia s koordinátorom [1] |
| Pracovná jednotka | Chat | Thread = plná Claude Code cloud session [2] |
| Paralelizmus | nie | áno, každý Thread na vlastnej vetve [2] |
| Limity | bežné | míňajú sa rýchlejšie [1] |
| Dostupnosť | všade | postupné nasadzovanie, najprv Pro a Max v Claude Code [3] |

- Existujúce projekty na Pro a Max fungujú ďalej a majú sa upgradovať, keď sa nasadenie rozšíri na chat a Cowork [4].
- Thready dnes bežia v cloude. Beh na vlastnom stroji je ohlásený ako „coming very soon“ [1].
- Ak Thready menia ten istý kód, prekryv sa rieši ako merge konflikt pri PR [1].

### 2. Slovník pojmov

| Pojem | Čo to je |
|---|---|
| Chat | konverzácia, písanie, analýza; všetky plány vrátane Free [5] |
| Cowork | viackrokové nekódové úlohy so súbormi a nástrojmi; platený plán [5] |
| Claude Code | softvérové inžinierstvo v termináli, IDE, desktope a na webe [5] |
| Zlúčenie Cowork + chat | od 16. 9. 2026, najprv Pro a Max; nasadenie nie je dokončené [5] |
| Memory | pri projektoch vzniká samostatná pamäť pre každý projekt [6] |
| Scheduled tasks | bežia v cloude, pokračujú bez zapnutého zariadenia [5] |
| Connectors | MCP integrácie, prístup k nástrojom a dátam [7] |
| Skills | učia Claude postup tak, ako ho robí tím [7] |
| Plugins | balík skills, connectors, príkazov a agentov [7] |
| CLAUDE.md | trvalý kontext Claude Code v každom sedení [8] |
| Usage pool | Chat, Cowork a Claude Code čerpajú zo spoločného limitu plánu [5] |

Mentálny model pre Claude Code: CLAUDE.md = čo Claude vždy vie; Skills = čo vie na požiadanie; MCP = k čomu sa vie dostať; Subagents = kde premýšľa izolovane; Hooks = čo sa deje automaticky; Plugins = ako to celé distribuuješ [8].

### 3. Integrácie

**VS Code.** Rozšírenie dáva natívne grafické rozhranie priamo v IDE a dokumentácia ho uvádza ako odporúčaný spôsob použitia [9]. Obsahuje vlastnú kópiu CLI, na `claude` v integrovanom termináli treba samostatnú inštaláciu CLI [10]. Funguje aj vo forkoch VS Code cez Open VSX [11].

**API pre agentov.** Tri úrovne abstrakcie:

| Úroveň | Čo to je |
|---|---|
| Messages API | priamy prístup k modelu, vlastný agentný loop |
| Agent SDK (Python, TypeScript) | rovnaké nástroje, agentný loop a správa kontextu ako Claude Code [12] |
| Managed Agents (beta) | hosted REST API, agent beží v izolovanom sandboxe [13]; tokeny plus 0,08 USD za hodinu sedenia [14] |

### 4. Porovnanie s Gemini a OpenAI

Koncepčne ide o podobný trojvrstvový vzor: spotrebiteľská appka, kódovací agent, platforma pre agentov. Názvoslovie a hranice sa líšia. Riadky „neoverené“ som nepotvrdil z primárneho zdroja.

| Vrstva | Claude | Gemini | OpenAI |
|---|---|---|---|
| API platforma | Messages API [12] | Gemini API; Agent Platform (premenovaný Vertex AI, apríl 2026) [15][16] | Responses API [17] |
| Lokálny agentný framework | Agent SDK [12] | neoverené | Agents SDK [17] |
| Hosted agenti | Managed Agents [13] | Agent Platform [16] | Agent Builder, Workspace Agents [17] |
| Kódovací agent | Claude Code | Antigravity (desktop + CLI) [18] | Codex [19] |
| Rozšírenia | MCP, Skills, Plugins [7] | neoverené | Apps SDK, Codex plugins [19] |
| Persóny vs agenti | Skills, Projects | Gems (jednoduché persóny) vs Agents [15] | neoverené |

## 🧪 Ako to použiť (aplikácia)

### Potreba → nástroj

| Potreba | Nástroj |
|---|---|
| Opakovaný kontext a inštrukcie pre tému | klasický Project |
| Rozdeliť väčší cieľ na paralelné práce v repe | nový Project s Threadmi |
| Opakovaný postup | Skill |
| Prístup k externým dátam | Connector (MCP) |
| Práca priamo v kóde | Claude Code vo VS Code |
| Produkčný agent vo vlastnej aplikácii | Agent SDK alebo Managed Agents |

### Enterprise roly (analógia autora, nie oficiálne rozdelenie)

| Rola | Typicky pracuje s | Prečo |
|---|---|---|
| Enterprise architekt | Chat + Project, Connectors; Kernaro nad EA modelom | znalostná práca, rozhodnutia, prístup k modelom a dokumentom |
| Solution architekt / vývojár | Claude Code vo VS Code, nový Project s Threadmi | práca v repe, plán a diffs pred schválením [9] |
| Business analytik | Chat, Cowork, Skills | dokumenty a opakované postupy |
| Platformový / AI inžinier | Agent SDK, Managed Agents, MCP servery | beh agentov v produkcii [12][13] |
| Governance, bezpečnosť | Plugins/Skills ako riadený balík, voľba poskytovateľa | jednotné nastavenie a kontrola dát |

### Kernaro AI (Sparx) ako architektonická analógia

Sparx Systems predstavil Kernaro ako AI hub pre Enterprise Architect [20]. Kernaro Assist je add-in priamo v EA [21], aktivuje sa cez Hub (OIDC prihlásenie) alebo lokálnu licenciu [22]. Podľa Sparx umožňuje používať preferovaného schváleného AI poskytovateľa a držať kontrolu nad bezpečnosťou, nákladmi a spracovaním dát [21]. Model Chat dáva odpovede nad modelom so zdrojmi [23]. Kernaro je dostupný ako SaaS aj self-managed [24]. Je postavený špecificky na modeloch Sparx EA [25].

| Kernaro | Claude analóg | Spoločný princíp |
|---|---|---|
| Kernaro Assist (add-in v EA) | Claude Code vo VS Code | AI priamo v autorskom nástroji |
| Kernaro AI Hub | Project + Connectors v tíme | zdieľaný kontext, riadený prístup |
| Model Chat, reporty | Chat nad dátami cez Connectors | konverzačný prístup pre stakeholderov |
| schválený AI poskytovateľ | Claude cez API alebo cloud platformy | poskytovateľ pod kontrolou organizácie |

Rozdiel: Kernaro pracuje nad štruktúrovaným repozitárom EA modelu, Claude je všeobecná platforma. Zhodujú sa vo vzore „AI vrstva nad autorským nástrojom a zdieľaným kontextom“.

## ⚡ Rýchly návod (Top)

1. Kontext a inštrukcie pre tému → Project.
2. Paralelná práca v repe → nový Project s Threadmi.
3. Opakovaný postup → Skill, dáta → Connector (MCP).
4. Kód → Claude Code vo VS Code.
5. Produkčný agent → Agent SDK alebo Managed Agents.

## 💡 Tipy a poznámky

- Chat, Cowork a Claude Code čerpajú zo spoločného limitu plánu, paralelné Thready ho míňajú rýchlejšie [5][1].
- Nový typ Projects je beta a dostupnosť sa líši podľa účtu [3].
- Obsah, ktorý nemá byť zdieľaný, patrí do samostatného projektu. Pamäť sa tvorí na projekt [6].
- Tabuľka enterprise rolí je autorská analógia, nie vyhlásenie výrobcu.

## ✅ Hodnota / Zhrnutie

Päť vrstiev (účet, povrchy, organizácia práce, výstupy, vývojári) dáva jednu mapu na rozhodovanie „čo kedy použiť“. Rovnaký vzor „AI vrstva v autorskom nástroji plus zdieľaný kontext“ nájdeš v Claude aj v Sparx Kernaro. To zjednodušuje vysvetlenie enterprise rolám.

## Zdroje

[1] https://claude.com/blog/projects-redesigned

[2] https://devops.com/anthropic-adds-a-coordinator-to-claude-projects-for-running-ai-work-in-parallel/

[3] https://claude.com/fr/resources/articles/projects-redesigned

[4] https://claude.com/ja/blog/projects-redesigned

[5] https://www.ai-toolbox.co/claude-management-and-productivity/claude-cowork-vs-chat-vs-code-2026

[6] https://www.anthropic.com/news/memory

[7] https://claude.com/docs/extend/overview.md

[8] https://code.claude.com/docs/en/features-overview.md

[9] https://code.claude.com/docs/en/vscode

[10] https://code.claude.com/docs/en/ide-integrations

[11] https://code.claude.com/docs/en/vscode-extension

[12] https://code.claude.com/docs/en/agent-sdk.md

[13] https://platform.claude.com/docs/en/managed-agents/overview.md

[14] https://claude.com/resources/articles/claude-managed-agents

[15] https://www.doit.com/blog/the-gemini-ecosystem-a-guide-to-googles-ai-naming

[16] https://cloud.google.com/blog/products/ai-machine-learning/introducing-gemini-enterprise-agent-platform?hl=en

[17] https://developers.openai.com/learn/agents

[18] https://cloud.google.com/blog/products/ai-machine-learning/innovations-from-google-io-26-on-google-cloud

[19] https://developers.openai.com/apps-sdk/changelog

[20] https://sparxsystems.com/press/newsletter/2026-05.html

[21] https://sparxsystems.com/forums/smf/index.php/topic,49241.msg284518.html

[22] https://kernaro.sparxsystems.com/?p=30936

[23] https://kernaro.sparxsystems.com/?p=26784

[24] https://kernaro.sparxsystems.com/?p=26759

[25] https://kernaro.sparxsystems.com/?p=26765

<!-- body:start -->

<!-- nav:knifes -->
> [⬅ KNIFES – Prehľad](../knifes_overview/KNIFE_Overview_Blog.md) • [Zoznam](../knifes_overview/KNIFE_Overview_List.md) • [Detaily](../knifes_overview/KNIFE_Overview_Details.md)
