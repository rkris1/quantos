# QuantOS

**An AI-native operating system for quantitative research.**

QuantOS turns disconnected strategy research into a governed experiment portfolio. It standardizes evidence, computes deterministic metrics, records provenance, and asks an evidence-constrained AI investment committee whether each hypothesis should advance, continue collecting, enter review, or be rejected.

> QuantOS does not promise to find winning trades. It helps researchers avoid deploying strategies that never deserved capital.

## Try QuantOS

- **Live product:** [quantos-research-os.rajesh-uc.chatgpt.site](https://quantos-research-os.rajesh-uc.chatgpt.site)
- **Build Week demo:** [QuantOS — AI-Native Quantitative Research](https://youtu.be/YwzMOXRYr6M)
- **Source code:** [github.com/rkris1/quantos](https://github.com/rkris1/quantos)
- **Build Week track:** Work & Productivity
- **Primary Codex session:** `019f7284-b69c-7702-8636-e758e2ace0c7`

## Why it exists

Institutional quantitative teams have researchers, data engineers, software engineers, risk managers, auditors, and investment committees. Independent researchers do not. QuantOS explores whether one builder working with Codex and GPT can operate with more of that rigor—without presenting AI as an ungrounded trading oracle.

The historical research families represented in this demo—ACE1, ACE2, ACE3, and WalletEdge—are case studies. The Build Week project is the new orchestration and evidence-review layer that unifies them.

## What the demo proves

- A single normalized ledger can govern research from multiple markets and methods.
- Rejected ideas remain useful, searchable evidence rather than disappearing into old notebooks.
- Decisions cite specific evidence packages and disclose missing or weak evidence.
- Attractive headline results can be rejected after costs, latency, capacity, or operational risk.
- Judges can run the complete product with curated local snapshots and no exchange credentials.

## Demo path

The UI is intentionally scripted into a judge-friendly three-minute path:

1. **Portfolio:** start on Funding Divergence, a candidate with positive net expectancy but incomplete live evidence.
2. **Failure:** open WalletEdge EVM and observe how latency, friction, and throughput destroy the headline edge.
3. **Committee:** run the review; QuantOS locks the metrics before presenting its evidence-cited **REJECT** decision.
4. **Audit:** open Evidence Registry to show the six local, immutable records and deterministic check summary.
5. **Learning:** finish in Research Graveyard, where three rejected ideas preserve their failure reason and the capital or effort protected.

## Run locally

Requirements: Node.js 22.13 or later.

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

Production validation:

```bash
npm run build
npm test
```

No `.env` file is required. Demo mode is the default and only mode in this submission.

## Repository map

```text
app/page.tsx              Complete interactive research console
app/experiment-schema.ts  Canonical normalized evidence contract
evidence/*.json           Six sanitized, immutable demo snapshots
tests/                    Render and evidence-package checks
```

## Architecture

```text
ACE1 / ACE2 / ACE3 / WalletEdge evidence
                     │
                     ▼
          Standard experiment schema
                     │
          ┌──────────┴──────────┐
          ▼                     ▼
 Deterministic metrics    AI committee review
          │                     │
          └──────────┬──────────┘
                     ▼
        QuantOS Research Console
                     │
      GO / COLLECT / REVIEW / REJECT
```

## Current scope

This submission is a read-only, local-evidence demonstration. It does not place orders, connect to exchanges, use credentials, provide financial advice, or claim profitable performance. All displayed records are curated demonstration snapshots designed to show the governance workflow.

The committee interaction is a deterministic demo of an evidence-constrained AI workflow. Its decisions and rationales are stored with each curated snapshot so judges receive a reliable offline experience. A production implementation would call a model with the same normalized evidence contract, validate its structured response, and retain the complete model/version/prompt audit record.

## How Codex and GPT-5.6 were used

QuantOS was built part-time by one independent builder using Codex and GPT-5.6 as an extended product, engineering, and research team. Codex accelerated the implementation loop: inspecting earlier research artifacts, shaping the normalized experiment contract, generating and revising the application, validating production builds, and deploying the working site. It also helped turn user feedback into concrete changes to navigation, progressive disclosure, review pacing, accessibility, and the plain-English capital explanation.

GPT-5.6 supported the reasoning-intensive parts of the workflow: comparing heterogeneous research families, challenging product and evidence assumptions, translating basis-point economics into understandable dollar examples, and refining the evidence-constrained decision narrative. The submitted demo remains deterministic and auditable: curated decisions are stored locally rather than generated live, so every judge sees the same result and no model is presented as an autonomous trading oracle.

Key human decisions remained explicit: which hypotheses entered the portfolio, what evidence qualified, which costs and failure modes mattered, and whether a result deserved additional time or capital. AI increased the builder's leverage; it did not replace financial judgment.

## Submission checklist

- [x] Runnable public-facing product with no external accounts
- [x] Unified multi-family research portfolio
- [x] Experiment detail and risk flags
- [x] Evidence-constrained committee flow
- [x] Reproducibility and provenance registry
- [x] Research graveyard
- [x] Sanitized local evidence package
- [x] Offline demo mode
- [x] Build and evidence tests
- [x] Public live product URL
- [x] Under-three-minute public YouTube demo
- [x] Build Week `/feedback` session ID
- [x] Codex and GPT-5.6 implementation explanation
- [x] Public MIT-licensed code repository for judging
- [ ] Complete and submit the Devpost entry

## Build Week thesis

One engineer with limited evenings and weekends can use Codex and GPT to gain capabilities that previously required a coordinated technical team. The goal is not to replace human judgment; it is to make disciplined, reproducible research more accessible.
