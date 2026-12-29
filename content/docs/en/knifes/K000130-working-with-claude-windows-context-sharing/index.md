---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-12-29T18:49:06.793200+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript
id: "K000130"

# Unikátne UUID – generuje skript
guid: "c3a03c3f-a8c3-405e-8f75-b18a94e3d2e6"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "knife"

# Názov zápisu – dopĺňa používateľ
title: "K000130 – Working with Claude: windows, context and sharing"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Where Claude runs, what its windows and conversations share, and how to work with it without losing your work or becoming dependent on AI."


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
tags: ["knife", "ai", "git", "guide", "beginner"]


# 🌍 LOCALIZATION -----------------------------------------------------

# Jazyk dokumentu – doplní skript podľa štruktúry
locale: "en"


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

# Working with Claude: windows, context and sharing

> **KNIFE** – Knowledge In Friendly Examples
> **Series:** Human–AI Collaboration
> **Level:** Beginner
> **Tags:** `ai` `claude` `git` `context` `security`

:::caution In Progress
Working version. Based on one working day on the KNIFE Starter project and on the Claude documentation, as of 29 December 2026. We have not tried moving conversations between windows live.
:::

## 🎯 What it solves (purpose, goal)

Claude can be opened in a browser, on a phone, in a desktop app, in VS Code and in a terminal. Questions come up quickly:

- Is it still the same Claude? Does one window know what I said in another?
- Where are my files and how far can the AI reach?
- What happens to my work when the AI or a server is unavailable?

## 🧩 How it solves it (principle)

### The whole picture

![I work on my computer, which connects to GitHub, artificial intelligence and a notes app](./img/collaboration.png)

- **Your own copy** of the template is created on the server (*Use this template* on GitHub).
- You download it to your computer with **clone**.
- After editing you **commit** (a stop in time, on your machine) and **push** (saved to the server).

### Every conversation has its own context

**Context** is what the AI currently "has in front of it": your messages, its answers and the files it has read. A new conversation starts without it.

![Every conversation has its own context; the files in the folder are shared](./img/sharing.png)

| How conversations hand information to each other | When |
|---|---|
| A file in the folder | conversations on the same computer see it at once |
| Commit (local Git) | the same, plus history and a way back |
| Push and pull via GitHub | another computer or the cloud |
| `/resume`, `--teleport` | you continue the same conversation in another window |
| Uploading a file to chat | chat gets a copy; upload again after a change |
| Connectors | the conversation reads a document from a service you connected |

### Claude windows

![Claude windows: web, VS Code, terminal and desktop app, and how a conversation moves between them](./img/windows.png)

| When the cloud (`claude.ai/code`) fits | When it does not |
|---|---|
| a long task and you want to close the laptop | it needs something not pushed to GitHub |
| an idea on the road, from your phone | it needs your apps or devices |
| several tasks at once, each with its own copy | confidential matters that should not leave your environment |

### How far Claude can reach

| Situation | What applies |
|---|---|
| The opened folder | it reads it; you confirm edits according to the permission mode |
| Outside the folder, Manual mode | file tools ask first |
| A terminal command you approve | everywhere your user account can go |
| A connected computer (laptop icon in chat) | files and apps, until you switch the connection off |

## 🧪 How to use it (application)

### Habits that worked

1. **Have anything that should outlive the conversation written to a file.** "Add this to scenar-test.md too" is enough. After an hour of work there was a usable scenario, not just chat history.
2. **Commit and push only on request.** First ask to be told what will be saved.
3. **Write commit messages for people.** They can be assembled into a diary that even a non-IT person understands.
4. **A screenshot is faster than a description.** Check that it shows no passwords or other people's data.
5. **Verify what the AI claims.** When setting up audio in OBS on a Mac, the first advice was wrong and only a test corrected it. For facts, ask for a source and a note on what is verified.
6. **Test automatically.** A GitHub test on Windows, macOS and Linux found a bug that did not show on the author's computer: on a clean machine the author name was missing.
7. **The grey suggestion in the input box is not a question to you.** It is a suggestion for your next message; Tab accepts it as your own.
8. **Name an internal command exactly.** A request in plain words works, but the more precise you are, the sooner you get what you expect.

### Security

- Whatever the AI needs to read is sent to its provider's servers.
- For Free, Pro and Max accounts, training on your content depends on a setting: https://claude.ai/settings/data-privacy-controls . With it on, data is kept for 5 years, otherwise 30 days. Team, Enterprise and API are not used for training by default.
- Do not connect your phone or the web to your computer until you know why you are doing it.

### Independence

![Claude edits files, a commit is made, push sends it to GitHub, where GitHub Actions can run a program](./img/push.png)

Today it is fashionable to put AI agents everywhere, often without a deeper analysis of the context. [CAA (Context Aware Approach)](../K000103-CAA_IN_SDLC/index.md) goes the other way: **understand the context first, then choose the solution.** Analysis often shows that you do not need an agent that decides anew on every run. An application is enough, one that AI helps to generate and that then runs without depending on an AI model.

| | AI agent on every run | Application built with AI's help |
|---|---|---|
| When the model is unavailable or gets more expensive | the work stops or costs more | the application keeps running, unchanged |
| Behaviour | may differ between runs | same input gives same output, if designed so |
| Verification | has to be monitored continuously | can be tested and the code read |
| When it makes sense | inputs vary and need judgement | the procedure is known and repeats |

:::caution In short
let AI help you build the process; run it as an ordinary program that can be tested and run on your own resources too. Otherwise we become voluntary hostages.
:::

### Digital workers and our responsibility

AI agents are digital workers, and **we are 100% responsible for them.** If we delegate work to outside workers, we must be able to answer:

| Question | Where to start |
|---|---|
| How do we vet them? | who operates them, on what terms, a trial on a task with a known result |
| How do we find out what they do? | activity logs, change history (Git), approval of sensitive steps |
| Do they work only for us? | where the data goes, what it may be used for, what they can access |

:::caution Remember
We do not hire a person without checks, a contract and assigned permissions. A digital worker deserves at least the same.
:::

This is a major topic, especially for the **management of organisations** and the **management of software development (SDLC)**.

## ✅ Value / Summary

- Conversations do not exchange context by themselves. Files are what they share.
- Git lets you travel in time, but only to what has been saved.
- AI reaches wherever you let it; an approved terminal command reaches far.
- A workshop is tidy when you finish by saving your work and noting where you are.

## Sources

- https://code.claude.com/docs/en/platforms
- https://code.claude.com/docs/en/claude-code-on-the-web
- https://code.claude.com/docs/en/remote-control
- https://code.claude.com/docs/en/security
- https://code.claude.com/docs/en/data-usage

<!-- body:start -->

<!-- nav:knifes -->
> [⬅ KNIFES – Overview](../knifes_overview/KNIFE_Overview_Blog.md) • [List](../knifes_overview/KNIFE_Overview_List.md) • [Details](../knifes_overview/KNIFE_Overview_Details.md)
---
