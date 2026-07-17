# QuantOS

**An AI-native operating system for quantitative research.**

QuantOS turns disconnected strategy research into a governed experiment portfolio. It standardizes evidence, computes deterministic metrics, records provenance, and asks an evidence-constrained AI investment committee whether each hypothesis should advance, continue collecting, enter review, or be rejected.

> QuantOS does not promise to find winning trades. It helps researchers avoid deploying strategies that never deserved capital.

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

1. Start on **Funding Divergence**, a candidate with positive net expectancy but incomplete live evidence.
2. Open **WalletEdge EVM** and observe how latency, friction, and throughput destroy the headline edge.
3. Run its committee review and inspect the evidence-grounded **REJECT** decision.
4. Compare it with **Altcoin TA Ensemble**, which fails different gates: net EV and parameter stability.
5. Filter to **Rejected** to reveal the research graveyard and the capital protected by disciplined rejection.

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

## Build Week thesis

One engineer with limited evenings and weekends can use Codex and GPT to gain capabilities that previously required a coordinated technical team. The goal is not to replace human judgment; it is to make disciplined, reproducible research more accessible.

