---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-11-27T22:06:07.428839+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript
id: "K000124"

# Unikátne UUID – generuje skript
guid: "8e31c84d-27ba-42ee-a18c-00d3e4da3c1a"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "knife"

# Názov zápisu – dopĺňa používateľ
title: "K000124 – Claude from Chat to API: Project, Thread, Code and enterprise roles (including Kernaro AI)"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "A map of the Claude layers (Chat, Cowork, Code, Project, Thread, Agent SDK, Managed Agents), a comparison with Gemini and OpenAI, and a projection onto enterprise roles, including an analogy with Sparx Kernaro AI for Enterprise Architect."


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
locale: "en"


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

# K000124 – Claude from Chat to API: Project, Thread, Code and enterprise roles (including Kernaro AI)

> **KNIFE** – Knowledge In Friendly Examples
> **Series:** Systemic Thinking in IT & Digital Fabrication
> **Level:** Intermediate
> **Tags:** `claude` `claude-code` `projects` `mcp` `agents` `enterprise-architecture` `kernaro` `sparx-ea`

## 🎯 What it solves

The terms around Claude overlap: Chat, Cowork, Claude Code, Project, Thread, Agent SDK, Managed Agents. In an enterprise team it then becomes unclear **who uses what**, and where one layer ends and the next begins.

This KNIFE gives one map in five layers, a short comparison with Gemini and OpenAI, and a projection onto enterprise roles. It uses **Sparx Kernaro AI** as an analogy from the architecture world: an AI layer over models in Enterprise Architect (hub installation: [K000121](../K000121-Kernaro-AI-Hub/index.md)).

Information as of 25 Nov 2026. Several features are in beta and keep changing.

## 🧩 How it solves it

![Claude conceptual architecture](./img/claude-architecture.png)

### 1. Hierarchy: Project → Chat or Thread

There are two generations of projects.

| | Classic Project | New Project (beta) |
|---|---|---|
| Essence | a folder: instructions, files, memory | a persistent conversation with a coordinator [1] |
| Work unit | Chat | Thread = a full Claude Code cloud session [2] |
| Parallelism | no | yes, each Thread on its own branch [2] |
| Limits | normal | used up faster [1] |
| Availability | everywhere | staged rollout, Pro and Max in Claude Code first [3] |

- Existing projects on Pro and Max keep working and are to be upgraded as the rollout expands to chat and Cowork [4].
- Threads run in the cloud today. Running on your own machine is announced as "coming very soon" [1].
- If Threads change the same code, the overlap is resolved as a merge conflict, as with any PR [1].

### 2. Glossary

| Term | What it is |
|---|---|
| Chat | conversation, writing, analysis; all plans including Free [5] |
| Cowork | multi-step non-coding tasks with files and tools; paid plan [5] |
| Claude Code | software engineering in terminals, IDEs, desktop and web [5] |
| Cowork + chat merge | since 16 Sep 2026, Pro and Max first; rollout not complete [5] |
| Memory | with projects, a separate memory is created for each project [6] |
| Scheduled tasks | run in the cloud and continue without the device being on [5] |
| Connectors | MCP integrations, access to tools and data [7] |
| Skills | teach Claude a procedure the way your team does it [7] |
| Plugins | bundle skills, connectors, commands and agents [7] |
| CLAUDE.md | persistent context Claude Code sees in every session [8] |
| Usage pool | Chat, Cowork and Claude Code draw from one shared plan limit [5] |

Mental model for Claude Code: CLAUDE.md = what Claude always knows; Skills = what it can do on demand; MCP = what it can reach; Subagents = where it thinks in isolation; Hooks = what happens automatically; Plugins = how you ship all of it [8].

### 3. Integrations

**VS Code.** The extension provides a native graphical interface inside the IDE, and the documentation lists it as the recommended way to use Claude Code in VS Code [9]. It bundles its own copy of the CLI; running `claude` in the integrated terminal needs a standalone CLI install [10]. It also works in VS Code forks via Open VSX [11].

**API for agents.** Three levels of abstraction:

| Level | What it is |
|---|---|
| Messages API | direct model access, your own agent loop |
| Agent SDK (Python, TypeScript) | the same tools, agent loop and context management as Claude Code [12] |
| Managed Agents (beta) | hosted REST API, each agent runs in an isolated sandbox [13]; token rates plus USD 0.08 per session hour [14] |

### 4. Comparison with Gemini and OpenAI

Conceptually it is a similar three-layer pattern: a consumer app, a coding agent, an agent platform. Naming and boundaries differ. Rows marked "unverified" were not confirmed from a primary source.

| Layer | Claude | Gemini | OpenAI |
|---|---|---|---|
| API platform | Messages API [12] | Gemini API; Agent Platform (renamed Vertex AI, April 2026) [15][16] | Responses API [17] |
| Local agent framework | Agent SDK [12] | unverified | Agents SDK [17] |
| Hosted agents | Managed Agents [13] | Agent Platform [16] | Agent Builder, Workspace Agents [17] |
| Coding agent | Claude Code | Antigravity (desktop + CLI) [18] | Codex [19] |
| Extensions | MCP, Skills, Plugins [7] | unverified | Apps SDK, Codex plugins [19] |
| Personas vs agents | Skills, Projects | Gems (simple personas) vs Agents [15] | unverified |

## 🧪 How to use it

### Need → tool

| Need | Tool |
|---|---|
| Recurring context and instructions for a topic | classic Project |
| Split a larger goal into parallel work in a repo | new Project with Threads |
| A repeatable procedure | Skill |
| Access to external data | Connector (MCP) |
| Working directly in code | Claude Code in VS Code |
| A production agent in your own application | Agent SDK or Managed Agents |

### Enterprise roles (the author's analogy, not an official split)

| Role | Typically works with | Why |
|---|---|---|
| Enterprise architect | Chat + Project, Connectors; Kernaro over the EA model | knowledge work, decisions, access to models and documents |
| Solution architect / developer | Claude Code in VS Code, new Project with Threads | work in the repo, plan and diffs before approval [9] |
| Business analyst | Chat, Cowork, Skills | documents and repeatable procedures |
| Platform / AI engineer | Agent SDK, Managed Agents, MCP servers | running agents in production [12][13] |
| Governance, security | Plugins/Skills as a controlled bundle, choice of provider | uniform setup and control of data |

### Kernaro AI (Sparx) as an architectural analogy

Sparx Systems introduced Kernaro as an AI hub for Enterprise Architect [20]. Kernaro Assist is an add-in inside EA [21], activated via the Hub (OIDC login) or a local license file [22]. According to Sparx it lets organizations use their preferred enterprise-approved AI provider while keeping control over security, governance, cost and data-processing policies [21]. Model Chat gives model-aware answers with source links [23]. Kernaro is available as SaaS and self-managed [24]. It is built specifically for Sparx EA models [25].

| Kernaro | Claude analogue | Shared principle |
|---|---|---|
| Kernaro Assist (add-in in EA) | Claude Code in VS Code | AI directly in the authoring tool |
| Kernaro AI Hub | Project + Connectors in a team | shared context, controlled access |
| Model Chat, reports | Chat over data via Connectors | conversational access for stakeholders |
| approved AI provider | Claude via API or cloud platforms | provider under organizational control |

Difference: Kernaro works over the structured repository of an EA model; Claude is a general platform. They share the pattern "an AI layer over the authoring tool and shared context".

## ⚡ Quick Guide

1. Context and instructions for a topic → Project.
2. Parallel work in a repo → new Project with Threads.
3. A repeatable procedure → Skill; data → Connector (MCP).
4. Code → Claude Code in VS Code.
5. A production agent → Agent SDK or Managed Agents.

## 💡 Tips and Notes

- Chat, Cowork and Claude Code share one plan limit, and parallel Threads use it up faster [5][1].
- The new type of Projects is beta and availability varies by account [3].
- Content that must not be shared belongs in a separate project. Memory is created per project [6].
- The enterprise-roles table is the author's analogy, not a vendor statement.

## ✅ Summary

Five layers (account, surfaces, organising work, outputs, developers) give one map for deciding what to use when. The same pattern, "an AI layer in the authoring tool plus shared context", appears in both Claude and Sparx Kernaro. That makes it easier to explain to enterprise roles.

## Sources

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
> [⬅ KNIFES – Overview](../knifes_overview/KNIFE_Overview_Blog.md) • [List](../knifes_overview/KNIFE_Overview_List.md) • [Details](../knifes_overview/KNIFE_Overview_Details.md)
