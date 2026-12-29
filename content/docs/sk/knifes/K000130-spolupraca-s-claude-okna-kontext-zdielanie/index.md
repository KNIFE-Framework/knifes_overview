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
guid: "23f659b3-4000-44b1-8aee-ff85cfac80db"


# 🧭 CONTEXT ---------------------------------------------------------

# DAO / doména (knife, sdlc, q12, 7ds...) dopĺňa skript
dao: "knife"

# Názov zápisu – dopĺňa používateľ
title: "K000130 – Spolupráca s Claude: okná, kontext a zdieľanie"

# Krátky popis – dopĺňa používateľ (voliteľné)
description: "Kde Claude beží, čo si jednotlivé okná a rozhovory zdieľajú a ako s ním pracovať, aby si o svoju prácu neprišiel a neostal od AI závislý."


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
locale: "sk"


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

# Spolupráca s Claude: okná, kontext a zdieľanie

> **KNIFE** – Knowledge In Friendly Examples
> **Séria:** Spolupráca človeka s AI
> **Úroveň:** Beginner
> **Tagy:** `ai` `claude` `git` `kontext` `bezpečnosť`

:::caution In Progress
Pracovná verzia. Vychádza z jedného pracovného dňa nad projektom KNIFE Starter a z dokumentácie Claude, stav k 29. 12. 2026. Prenos rozhovorov medzi oknami sme naživo neskúšali.
:::

## 🎯 Čo rieši (účel, cieľ)

Claude sa dá otvoriť v prehliadači, v mobile, v aplikácii na počítači, vo VS Code aj v termináli. Rýchlo vzniknú otázky:

- Je to stále ten istý Claude? Vie jedno okno, čo som povedal v druhom?
- Kde sú moje súbory a kam všade sa AI dostane?
- Čo sa stane s mojou prácou, keď AI alebo server nebude dostupný?

## 🧩 Ako to rieši (princíp)

### Celý obraz

![Ja pracujem na svojom počítači, ktorý sa spája s GitHubom, umelou inteligenciou a poznámkami](./img/spolupraca.png)

- Na serveri vznikne **tvoja vlastná kópia** šablóny (na GitHube *Use this template*).
- K sebe si ju stiahneš cez **clone**.
- Po úpravách spravíš **commit** (zastávka v čase u teba) a **push** (uloženie na server).

### Každý rozhovor má vlastný kontext

**Kontext** je to, čo AI práve „má pred sebou“: tvoje správy, jej odpovede a súbory, ktoré prečítala. Nový rozhovor začína bez neho.

![Každý rozhovor má vlastný kontext; spoločné sú súbory v priečinku](./img/zdielanie.png)

| Cesta, ako si rozhovory odovzdajú informácie | Kedy |
|---|---|
| Súbor v priečinku | rozhovory na tom istom počítači ho vidia hneď |
| Commit (lokálny Git) | to isté, navyše história a možnosť vrátiť sa |
| Push a pull cez GitHub | iný počítač alebo cloud |
| `/resume`, `--teleport` | pokračuješ v tom istom rozhovore v inom okne |
| Nahratie súboru do chatu | chat dostane kópiu, po zmene ju nahraj znova |
| Konektory | rozhovor si prečíta dokument zo služby, ktorú si pripojil |

### Okná Claude

![Okná Claude: web, VS Code, terminál a aplikácia a ako sa medzi nimi prenáša rozhovor](./img/okna.png)

| Kedy sa hodí cloud (`claude.ai/code`) | Kedy nie |
|---|---|
| dlhšia úloha a chceš zavrieť notebook | potrebuje niečo, čo nie je pushnuté na GitHub |
| nápad na ceste, z mobilu | treba tvoje aplikácie alebo zariadenia |
| viac úloh naraz, každá s vlastnou kópiou | dôverné veci, ktoré nemajú opustiť tvoje prostredie |

### Kam všade Claude dosiahne

| Situácia | Čo platí |
|---|---|
| Otvorený priečinok | číta ho; úpravy potvrdzuješ podľa povoľovacieho režimu |
| Mimo priečinka, režim Manual | súborové nástroje sa najprv opýtajú |
| Príkaz v termináli, ktorý schváliš | všade, kam tvoj používateľský účet |
| Pripojený počítač (ikona notebooka v chate) | súbory aj aplikácie, kým prepojenie nevypneš |

## 🧪 Ako to použiť (aplikácia)

### Návyky, ktoré sa osvedčili

1. **Čo má prežiť rozhovor, nechaj zapísať do súboru.** Stačí „zapíš aj toto do scenar-test.md“. Po hodine práce tak vznikol použiteľný scenár, nie len história chatu.
2. **Commit a push len na požiadanie.** Predtým si nechaj povedať, čo sa bude ukladať.
3. **Píš správy commitov pre ľudí.** Z nich sa dá poskladať denník, ktorému rozumie aj neITčkár.
4. **Snímka obrazovky je rýchlejšia než opis.** Skontroluj ale, či na nej nie sú heslá alebo cudzie údaje.
5. **Over, čo AI tvrdí.** Pri nastavovaní zvuku v OBS na Macu bola prvá rada chybná a opravila ju až skúška. Pri faktoch si pýtaj zdroj a poznámku, čo je overené.
6. **Testuj automaticky.** Test na GitHube na Windows, macOS a Linuxe odhalil chybu, ktorá sa na počítači autora neprejavila: na čistom stroji chýbalo meno autora.
7. **Sivý návrh v poli na písanie nie je otázka na teba.** Je to návrh tvojej ďalšej správy; klávesom Tab ho prijmeš ako vlastný.
8. **Interný príkaz povedz presne.** Slovná prosba funguje, ale čím presnejšie sa vyjadríš, tým skôr dostaneš, čo čakáš.

### Bezpečnosť

- Čo AI potrebuje prečítať, posiela sa na servery jej prevádzkovateľa.
- Pri účtoch Free, Pro a Max závisí trénovanie na tvojom obsahu od nastavenia: https://claude.ai/settings/data-privacy-controls . So zapnutou voľbou sa údaje uchovávajú 5 rokov, inak 30 dní. Pri Team, Enterprise a API sa predvolene netrénuje.
- Nepripájaj telefón ani web k počítaču, kým nevieš, prečo to robíš.

### Nezávislosť

![Claude upraví súbory, vznikne commit, push ho pošle na GitHub a tam môže GitHub Actions spustiť program](./img/push.png)

Dnes je móda dávať AI agentov všade, často bez hlbšej analýzy kontextu. [CAA (Context Aware Approach)](../K000103-CAA_IN_SDLC/index.md) ide opačne: **najprv pochop kontext, potom vyber riešenie.** Po analýze sa často ukáže, že netreba agenta, ktorý pri každom behu znova rozhoduje. Stačí aplikácia, ktorú AI pomôže vygenerovať a ktorá potom beží bez závislosti od AI modelu.

| | AI agent pri každom behu | Aplikácia vytvorená s pomocou AI |
|---|---|---|
| Keď model nie je dostupný alebo zdražie | práca sa zastaví alebo stojí viac | aplikácia beží ďalej, bez zmeny |
| Správanie | môže sa medzi behmi líšiť | rovnaký vstup dá rovnaký výstup, ak je tak navrhnutá |
| Overenie | treba sledovať priebežne | dá sa otestovať a prečítať kód |
| Kedy dáva zmysel | vstupy sú premenlivé a vyžadujú úsudok | postup je známy a opakuje sa |

:::caution Stručne
AI nech proces pomôže postaviť; spúšťaj ho ako obyčajný program, ktorý sa dá otestovať a spustiť aj na vlastných zdrojoch. Inak sa staneme dobrovoľnými rukojemníkmi.
:::

### Digitálni pracovníci a naša zodpovednosť

AI agenti sú digitálni pracovníci a **zodpovedáme za nich na 100 %.** Ak si prácu necháme robiť cudzími pracovníkmi, musíme vedieť odpovedať:

| Otázka | Čím začať |
|---|---|
| Ako ich preveríme? | kto ich prevádzkuje, za akých podmienok, skúška na úlohe so známym výsledkom |
| Ako zistíme, čo vykonávajú? | záznamy o činnosti, história zmien (Git), schvaľovanie citlivých krokov |
| Pracujú len pre nás? | kam odchádzajú údaje, na čo sa smú použiť, ku čomu majú prístup |

:::caution Zapamätaj si
Ľudského pracovníka neprijmeme bez preverenia, zmluvy a pridelených práv. Digitálny si zaslúži aspoň to isté.
:::

Je to veľká téma najmä pre **manažment organizácií** a **manažment vývoja softvéru (SDLC)**.

## ✅ Hodnota / Zhrnutie

- Rozhovory si kontext samy nevymieňajú. Spoločné sú súbory.
- Git umožňuje cestovať v čase, ale len k tomu, čo je uložené.
- AI dosiahne tam, kam ju pustíš; schválený príkaz v termináli dosiahne ďaleko.
- Dielňa je upratená, keď prácu skončíš uložením a zápisom toho, kde si.

## Zdroje

- https://code.claude.com/docs/en/platforms
- https://code.claude.com/docs/en/claude-code-on-the-web
- https://code.claude.com/docs/en/remote-control
- https://code.claude.com/docs/en/security
- https://code.claude.com/docs/en/data-usage

<!-- body:start -->

<!-- nav:knifes -->
> [⬅ KNIFES – Prehľad](../knifes_overview/KNIFE_Overview_Blog.md) • [Zoznam](../knifes_overview/KNIFE_Overview_List.md) • [Detaily](../knifes_overview/KNIFE_Overview_Details.md)
---
