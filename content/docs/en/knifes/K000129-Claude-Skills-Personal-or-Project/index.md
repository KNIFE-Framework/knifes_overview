---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-12-28T21:04:28.233225+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript
id: "K000129"

# Unikátne UUID – generuje skript
guid: "da3bfddf-e72e-479f-a6f5-9a7180bdd6a1"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "knife"

# Názov zápisu – dopĺňa používateľ
title: "K000129 – Claude skills: personal or project, and which one wins"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "When a Claude skill belongs in your home folder and when in the repository, which one wins when names collide, and how to keep a repository self-contained."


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
tags: ["claude-code", "skills", "configuration", "guide"]


# 🌍 LOCALIZATION -----------------------------------------------------

# Jazyk dokumentu – doplní skript podľa štruktúry
locale: "en"


# 🕒 LIFECYCLE --------------------------------------------------------

# Dátum vytvorenia – generuje skript
created: "2026-12-28 22:04"

# Dátum poslednej úpravy – dopĺňa človek
modified: "2026-12-28 22:04"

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

# Claude skills: personal or project, and which one wins

> **KNIFE** – Knowledge In Friendly Examples
> **Level:** Beginner
> **Tags:** `claude-code` `skills` `configuration` `guide`

## 🎯 What it solves

You type `/knife` expecting the command of the current project, but something else runs and it points at another repository. The cause is a skill with the same name in your home folder.

The goal is to know **where a skill lives, where it applies and what travels with a clone**.

## 🧩 How it solves it

| | Personal | Project |
|---|---|---|
| Location | `~/.claude/skills/<name>/SKILL.md` | `.claude/skills/<name>/SKILL.md` or `.claude/commands/<name>.md` in the repository |
| Applies | in all your projects on this computer | in that project |
| Travels with a clone | no | yes, if committed |
| Same name | **takes precedence** | yields to the personal one |

The Claude Code documentation says:

- "Enterprise over personal, and personal over project."
- When a skill and a file in `.claude/commands/` share a name, the skill wins.

Watch out for the opposite expectation: the closer setting (project) does **not** override the more distant one (personal) here.

## 🧪 How to use it

**Rule of thumb:** if a skill mentions a specific path, repository or project rules, it belongs in the repository. Keep personal skills for what you want to behave the same everywhere.

**A real example.** One personal `knife` skill served two repositories and contained a "topic → repository" table. A new template repository had its own `/knife` command, which the personal skill would have shadowed.

The fix:

1. Back up the personal skill.
2. Give each repository its own copy, edited so that it only talks about that repository.
3. Add a rule to the copy: work only in this repository, go outside only on explicit request.
4. Remove the personal skill.

Check what you have, personal and per project:

```bash
ls ~/.claude/skills
ls .claude/skills .claude/commands
```

## 💡 Tips and notes

- Do not put absolute paths into a repository skill. They will not work after cloning on another computer.
- A skill in a public repository is public. Before committing, check that it does not mention private projects.
- Until a new copy is committed, a clone will not contain it.
- `CLAUDE.md` splits the same way: `~/.claude/CLAUDE.md` is personal, `CLAUDE.md` in the repository belongs to the project.

## ✅ Summary

A personal skill applies everywhere and takes precedence. A project skill travels with the repository. A repository that should work for someone else must contain everything it needs.

**What is verified (28 Dec 2026):** the order of precedence is taken from the documentation; I did not run the shadowing case in practice. Splitting the skill into two copies and removing the personal one has been done. After the split, the template repository offered its own `/knife` command. The copies in the target repositories have not been run yet.

## Sources

- [Claude Code: Skills](https://code.claude.com/docs/en/skills), as of 28 Dec 2026

<!-- body:start -->

<!-- nav:knifes -->
> [⬅ KNIFES – Overview](../knifes_overview/KNIFE_Overview_Blog.md) • [List](../knifes_overview/KNIFE_Overview_List.md) • [Details](../knifes_overview/KNIFE_Overview_Details.md)
