---
title: "TrueScout — World Cup 2026 Intelligence"
slug: truescout
summary: "World Cup 2026 forecasts and league-adjusted player ratings. Saved before kickoff: 24 of 31 knockout matches called correctly, Brier score 0.171."
description: "World Cup 2026 intelligence platform built end-to-end: hierarchical Bayesian player ratings (pure NumPy, no PyMC/NumPyro dependency) with league-adjustment via partial pooling, 100K-run Monte Carlo bracket simulations with calibrated advancement probabilities, and Brier-score self-evaluation against bookmaker odds. Forecasts saved before kickoff: 24 of 31 knockout matches called correctly, Brier score 0.171 against 0.169 for bookmakers and 0.250 for a coin flip."
category: Predictive Analytics
stack:
  - Python
  - Bayesian Modeling
  - Monte Carlo Simulation
  - DuckDB
  - Next.js
  - FastAPI
  - GitHub Actions
  - Scikit-Learn
  - LLM Integration
repoUrl: https://github.com/shehzanwar/TrueScout-WC26
liveUrl: https://truescout.vercel.app/world-cup-2026
featured: true
order: 1
coverIcon: lucide:radar
publishedAt: 2026-06-15
status: archived
---

## Problem

Raw football statistics lie. A striker scoring 0.5 goals per 90 minutes in Liga MX and one scoring the same in the Bundesliga are not the same player — yet naive aggregations treat them identically. In the World Cup knockout rounds, 32 squads from wildly different competitive environments meet, and this gap between raw numbers and true quality is especially wide.

TrueScout was built to close that gap: ingest data across all qualifying leagues, adjust for competitive context, and produce ratings that support honest comparisons across confederations.

## Metric Design — Hierarchical Bayesian Rating Model

Player ratings use hierarchical Bayesian partial pooling, implemented from scratch in NumPy — no PyMC or NumPyro dependency. Each player's performance is modeled as drawn from a league-level distribution, which itself is drawn from a global prior. This structure does two things simultaneously:

1. **League adjustment** — a striker's contribution is discounted or amplified based on the estimated quality of their league, inferred from cross-league player overlap and international results.
2. **Uncertainty propagation** — players with fewer appearances get pulled toward the league mean rather than overfitting to small samples. A one-game wonder doesn't rank alongside a 30-game consistent performer.

Ratings are position-scoped (forwards rated on attack contribution, defenders on defensive actions) and reported as percentile scores within position group, making them directly comparable across leagues and roles.

## Decision Output — Monte Carlo Bracket Simulation

Each team's strength is the average rating of its 15 highest-rated players. A Bradley–Terry model with an allowance for draws turns the gap between two teams into a probability of advancing, with its scale fitted to the tournament's completed knockout matches. The remaining bracket was then simulated 100,000 times on each run, carrying winners through every round to the final.

The output is a calibrated probability distribution for every team reaching every stage: Round of 32, Round of 16, Quarterfinals, Semifinals, Final, and Champion. These are presented as percentages on the dashboard, not fake certainty.

## Self-Evaluation — Brier Score vs. Bookmaker Baseline

Prediction systems without honest self-assessment are sports-media content dressed as analytics. TrueScout scores the last forecast saved before each kickoff with a Brier score, and compares it with a coin flip and with the probabilities implied by bookmaker odds on the same matches.

## Final Record

The tournament ended July 19, 2026, and the pipeline is now frozen.

| 31 matches | Brier score (lower is better) | Favourite advanced |
|---|---|---|
| TrueScout | 0.171 | 24 of 31 |
| Bookmakers | 0.169 | 23 of 31 |
| Coin flip | 0.250 | n/a |

TrueScout did much better than a coin flip and about as well as the bookmakers. 31 matches is too few to say which of the two was better.

- One knockout match, South Africa v Canada, has no forecast saved before kickoff and is left out.
- The timing comes from the repository's commit history: forecasts were saved between 16 minutes and 18 hours before kickoff.
- Bookmaker figures are ESPN's 90-minute odds with the draw split evenly, not closing odds.
- The model changed during the tournament, so this is the record of the project rather than of one fixed model.

## Guardrailed LLM Scouting Narratives

During the tournament a language model wrote scouting reports from each player's figures. The site now shows the saved reports, labelled as AI-written, and makes no live AI calls. Generation was confidence-gated: players with high model certainty (large sample, consistent performance) receive a data-analyst-voice summary that cites specific metrics. Players with sparse data receive a scout-voice summary that reflects the uncertainty explicitly — no invented statistics, no false confidence. The gating logic enforces this in code, not in the prompt.

## Operational Reliability — Nightly Pipeline (Now Disabled)

During the tournament, the ETL ran nightly on GitHub Actions across nine sequential steps: data ingestion from multiple sources, validation against expected schemas, league normalization, Bayesian model refit, bracket simulation rerun, output assertion checks (probability sums to 1, Brier score within bounds), database write to DuckDB, and API cache refresh, with soft-fail logic for non-critical data gaps. Sofascore blocks cloud servers, so its data was added from a local machine. The pipeline is now disabled and the data is frozen at the final tournament state.

A successor project, TrueScout-PL, is in active development, applying the same rating and calibration approach to the Premier League. Its forecasts are live at [truescout.vercel.app](https://truescout.vercel.app).
