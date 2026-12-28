---
# 🧩 Versioning – systém dopĺňa automaticky
fm_version: "1.0.1"

# Dátum buildu – generuje skript
fm_build: "2026-12-28T20:23:53.959507+00:00"

# Poznámka k verzii – voliteľné
fm_version_comment: ""


# 🆔 IDENTITY --------------------------------------------------------

# ID generuje CLI / skript
id: "K000129"

# Unikátne UUID – generuje skript
guid: "5ec8704f-16bc-4751-9714-5279eec2c5fe"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "knife"

# Názov zápisu – dopĺňa používateľ
title: "K000129 – Claude skilly: osobný alebo projektový, a kto vyhrá"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Kedy patrí Claude skill do domovského priečinka a kedy do repozitára, ktorý vyhrá pri rovnakom mene a ako udržať repozitár izolovaný."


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
tags: ["claude-code", "skills", "konfiguracia", "guide"]


# 🌍 LOCALIZATION -----------------------------------------------------

# Jazyk dokumentu – doplní skript podľa štruktúry
locale: "sk"


# 🕒 LIFECYCLE --------------------------------------------------------

# Dátum vytvorenia – generuje skript
created: "2026-12-28 21:23"

# Dátum poslednej úpravy – dopĺňa človek
modified: "2026-12-28 21:23"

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

# Claude skilly: osobný alebo projektový, a kto vyhrá

> **KNIFE** – Knowledge In Friendly Examples
> **Úroveň:** Beginner
> **Tagy:** `claude-code` `skills` `konfiguracia` `guide`

:::caution In Progress
This article is being actively worked on. Content may be incomplete or subject to change.
:::

## 🎯 Čo rieši (účel, cieľ)

Napíšeš `/knife` a očakávaš príkaz tohto projektu, no spustí sa niečo iné, čo mieri do cudzieho repozitára. Príčina je, že skill s rovnakým menom existuje aj v tvojom domovskom priečinku.

Cieľom je vedieť, **kde skill leží, kde platí a čo pôjde s klonom repozitára**.

## 🧩 Ako to rieši (princíp)

| | Osobný | Projektový |
|---|---|---|
| Kde leží | `~/.claude/skills/<meno>/SKILL.md` | `.claude/skills/<meno>/SKILL.md` alebo `.claude/commands/<meno>.md` v repozitári |
| Kde platí | vo všetkých tvojich projektoch na tomto počítači | v tom projekte |
| Ide s klonom | nie | áno, ak je commitnutý |
| Pri rovnakom mene | **má prednosť** | ustúpi osobnému |

Dokumentácia Claude Code k tomu píše:

- „Enterprise over personal, and personal over project.“
- Pri zhode skillu a súboru v `.claude/commands/` vyhráva skill.

Pozor na opačné očakávanie: bližšie nastavenie (projektové) tu **neprebíja** vzdialenejšie (osobné).

## 🧪 Ako to použiť (aplikácia)

**Pomôcka pri rozhodovaní:** ak skill spomína konkrétnu cestu, repozitár alebo pravidlá projektu, patrí do repozitára. Osobný nechaj na to, čo chceš mať všade rovnako.

**Príklad z praxe.** Jeden osobný skill `knife` obsluhoval dva repozitáre a obsahoval tabuľku „téma → repozitár“. Nový šablónový repozitár mal vlastný príkaz `/knife`, ktorý by osobný skill prekryl.

Riešenie:

1. Osobný skill zálohovať.
2. Do každého repozitára dať vlastnú kópiu, upravenú tak, aby hovorila len o ňom.
3. Do kópie doplniť pravidlo: pracuj len v tomto repozitári, mimo neho len na výslovný pokyn.
4. Osobný skill odstrániť.

Kontrola, čo máš osobné a čo projektové:

```bash
ls ~/.claude/skills
ls .claude/skills .claude/commands
```

## 💡 Tipy a poznámky

- Do skillu v repozitári nepíš absolútne cesty. Po klonovaní na inom počítači by neplatili.
- Skill vo verejnom repozitári je verejný. Pred commitom skontroluj, či nespomína súkromné projekty.
- Kým nová kópia nie je commitnutá, v klone nebude.
- Podobne sa delí aj `CLAUDE.md`: `~/.claude/CLAUDE.md` je osobný, `CLAUDE.md` v repozitári patrí projektu.

## ✅ Hodnota / Zhrnutie

Osobný skill platí všade a má prednosť. Projektový ide s repozitárom. Repozitár, ktorý má fungovať aj u niekoho iného, musí mať všetko potrebné v sebe.

**Čo je overené (28. 12. 2026):** poradie prednosti je prevzaté z dokumentácie, prekrytie príkazu som v praxi nespúšťal. Rozdelenie skillu na dve kópie a odstránenie osobného je urobené. Po rozdelení sa v šablónovom repozitári ponúkal jeho vlastný príkaz `/knife`. Kópie v cieľových repozitároch zatiaľ neboli spustené.

## Zdroje

- [Claude Code: Skills](https://code.claude.com/docs/en/skills), stav k 28. 12. 2026

<!-- body:start -->

<!-- nav:knifes -->
> [⬅ KNIFES – Prehľad](../knifes_overview/KNIFE_Overview_Blog.md) • [Zoznam](../knifes_overview/KNIFE_Overview_List.md) • [Detaily](../knifes_overview/KNIFE_Overview_Details.md)
---
