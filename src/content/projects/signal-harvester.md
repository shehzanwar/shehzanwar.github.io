---
title: "Signal Harvester — Local Intelligence Triage"
slug: signal-harvester
summary: "A self-hosted news pipeline that turns 50 RSS feeds into one short morning edition. A language model on my own GPU ranks and summarizes every story."
description: "A self-hosted news pipeline: reads 50 RSS feeds each morning, extracts article text, and uses Qwen3-8B on llama.cpp to assign an urgency tier, summary, tags and editorial tone. Reports of the same event are grouped, then published to a local dashboard, a public demo and a private site. YAML profiles set the feeds and tier definitions, so a new subject needs no code. Article text is never sent to a hosted model."
category: Data Engineering
stack:
  - Python
  - llama.cpp
  - FastAPI
  - React
  - SQLite
  - Pydantic
  - TypeScript
  - Cloudflare
repoUrl: https://github.com/shehzanwar/signal-harvester
liveUrl: https://shehzanwar.github.io/signal-harvester/
featured: true
order: 2
coverIcon: lucide:radio-tower
publishedAt: 2026-04-01
status: shipped
---

## Problem

Following dozens of news feeds means reading the same event many times over while the few urgent stories get buried. A hosted LLM could do the sorting, but it would charge per token and receive the full text of every article.

## Approach

Every morning Signal Harvester reads 50 RSS feeds, extracts the article text, and passes each new story to Qwen3-8B running in llama.cpp on a consumer GPU. The model returns an urgency tier, a summary, tags and the article's editorial tone. A typical day is 230 to 350 new stories and takes about half an hour.

- **Critical (T1):** changes something now.
- **Notable (T2):** important, but nothing has to happen today.
- **Background (T3):** context, opinion and routine updates.
- **Noise:** left out of the edition.

Reports of the same event are then grouped by the rare words their titles and tags share, so ten outlets covering one story become one entry. Public discussion counts from Hacker News, Lemmy and Mastodon are added last.

Feeds, tier definitions and interests live in a YAML profile. Pointing the pipeline at a new subject takes a new file and no code; the repository includes profiles for personal finance, AI research and soccer.

## Keeping a Small Model Honest

- **Checked output:** every answer is validated against a schema, retried once with the error explained, and set aside if it is still wrong.
- **Cautious tiers:** small models tend to call everything critical, so the model is told to pick the lower tier when unsure.
- **Golden set:** 50 hand-labeled articles score any change of model or prompt, tier by tier. One larger model scored slightly higher overall but demoted every Critical story in a real day's sample, so it was not adopted.

Summaries and tiers can still be wrong, so every story links to its source.

## Interface

One React codebase builds three versions: a local dashboard served by FastAPI, a [public demo](https://shehzanwar.github.io/signal-harvester/), and a private site behind a login. The front page is short on purpose. It opens with five must-know stories, then a few chosen by interest, and then it ends.

## Privacy

Article text is read and summarized on my own PC and never goes to a hosted model. The public demo receives only headlines, summaries and links. The pipeline goes online for the feeds and articles, the discussion counts, and any optional source or notification that is switched on.
