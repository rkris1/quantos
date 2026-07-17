"use client";

import { useMemo, useState } from "react";

type Decision = "CONDITIONAL GO" | "CONTINUE COLLECTING" | "REVIEW" | "REJECT";

type Experiment = {
  id: string;
  name: string;
  family: string;
  market: string;
  stage: string;
  decision: Decision;
  updated: string;
  hypothesis: string;
  sample: string;
  expectancy: string;
  confidence: number;
  integrity: number;
  capacity: string;
  friction: string;
  evidence: string[];
  flags: string[];
  rationale: string;
  hash: string;
};

const experiments: Experiment[] = [
  {
    id: "ace1-funding",
    name: "Funding Divergence",
    family: "ACE1",
    market: "Coinbase perpetuals",
    stage: "Sandbox",
    decision: "CONDITIONAL GO",
    updated: "14 min ago",
    hypothesis: "Extreme funding dislocations mean-revert when open interest confirms crowded positioning.",
    sample: "312 signals",
    expectancy: "+18.4 bps",
    confidence: 78,
    integrity: 98,
    capacity: "$180k est.",
    friction: "6.2 bps",
    evidence: ["1C staged ledger", "Funding + OI snapshot", "Cost sensitivity grid"],
    flags: ["Regime concentration", "Live sample pending"],
    rationale: "Net expectancy remains positive after conservative friction, but evidence is concentrated in two volatility regimes. Advance only to capped paper deployment while collecting an independent live sample.",
    hash: "4f7a9c2e…01b8",
  },
  {
    id: "ace1-crowded",
    name: "Crowded Long Reversal",
    family: "ACE1",
    market: "Crypto futures",
    stage: "Sandbox",
    decision: "CONTINUE COLLECTING",
    updated: "2 hr ago",
    hypothesis: "Crowded long positioning creates short-horizon downside asymmetry after momentum exhaustion.",
    sample: "94 signals",
    expectancy: "+9.1 bps",
    confidence: 61,
    integrity: 96,
    capacity: "$95k est.",
    friction: "7.0 bps",
    evidence: ["1A research ledger", "Exclusion register", "Bootstrap intervals"],
    flags: ["Underpowered sample", "Wide confidence interval"],
    rationale: "The direction is promising, but the sample is too small and the net edge is fragile under the high-friction scenario. Preserve the hypothesis and continue collection without capital promotion.",
    hash: "d93be817…a6c0",
  },
  {
    id: "ace2-ofi",
    name: "OFI Microstructure",
    family: "ACE2",
    market: "Prediction markets",
    stage: "Live evidence",
    decision: "REVIEW",
    updated: "Yesterday",
    hypothesis: "Order-flow imbalance predicts near-term price movement in thin event contracts.",
    sample: "1,842 fills",
    expectancy: "+11.7 bps",
    confidence: 73,
    integrity: 91,
    capacity: "$28k est.",
    friction: "4.8 bps",
    evidence: ["Fill ledger", "Queue-position audit", "Contract cohort report"],
    flags: ["Limited capacity", "Selection bias review"],
    rationale: "Observed edge survives recorded costs, but small capacity and possible contract-selection bias require an auditor review before any expansion.",
    hash: "087cba34…ef72",
  },
  {
    id: "walletedge-evm",
    name: "WalletEdge EVM",
    family: "WalletEdge",
    market: "On-chain wallets",
    stage: "Paper",
    decision: "REJECT",
    updated: "3 days ago",
    hypothesis: "Consistently profitable wallets can be identified and followed with enough speed to retain their edge.",
    sample: "427 wallets",
    expectancy: "+2.3 bps",
    confidence: 39,
    integrity: 94,
    capacity: "$12k est.",
    friction: "21.6 bps",
    evidence: ["EVM wallet cohort", "Latency study", "Throughput model"],
    flags: ["Edge lost after latency", "Commercially insignificant", "Low throughput"],
    rationale: "Headline wallet returns do not survive realistic detection latency, gas, and execution costs. Expected throughput is insufficient to justify further engineering. Archive the experiment and retain its evidence.",
    hash: "a14d772c…93fe",
  },
  {
    id: "ace3-ta",
    name: "Altcoin TA Ensemble",
    family: "ACE3",
    market: "Altcoin spot",
    stage: "Research",
    decision: "REJECT",
    updated: "6 days ago",
    hypothesis: "A multi-indicator technical ensemble generalizes across liquid altcoins.",
    sample: "6,208 trades",
    expectancy: "−4.7 bps",
    confidence: 22,
    integrity: 99,
    capacity: "$240k est.",
    friction: "13.1 bps",
    evidence: ["Walk-forward report", "Fee stress test", "Parameter stability map"],
    flags: ["Negative net EV", "Parameter instability", "Overfit risk"],
    rationale: "Gross results disappear after fees and slippage, while parameter choices are unstable across folds. The strategy fails both economic and generalization gates.",
    hash: "c2881fe0…5da9",
  },
  {
    id: "ace3-incentives",
    name: "Protocol Incentives",
    family: "ACE3",
    market: "DeFi protocols",
    stage: "Research",
    decision: "REJECT",
    updated: "8 days ago",
    hypothesis: "New protocol incentives create repeatable, capacity-scalable yield opportunities.",
    sample: "38 protocols",
    expectancy: "+6.0 bps",
    confidence: 44,
    integrity: 88,
    capacity: "$42k est.",
    friction: "9.4 bps",
    evidence: ["Protocol cohort", "Dilution model", "Operational risk memo"],
    flags: ["Smart-contract risk", "High operational load", "Weak risk-adjusted return"],
    rationale: "Incremental yield is too small relative to contract, bridge, and operational risk. The opportunity does not clear the commercial viability gate.",
    hash: "fe880d19…2ca1",
  },
];

const decisionLabel: Record<Decision, string> = {
  "CONDITIONAL GO": "Conditional go",
  "CONTINUE COLLECTING": "Collecting",
  REVIEW: "In review",
  REJECT: "Rejected",
};

export default function Home() {
  const [selectedId, setSelectedId] = useState(experiments[0].id);
  const [filter, setFilter] = useState<"ALL" | "ACTIVE" | "REJECTED">("ALL");
  const [committeeOpen, setCommitteeOpen] = useState(false);
  const selected = experiments.find((item) => item.id === selectedId) ?? experiments[0];
  const visible = useMemo(() => experiments.filter((item) => {
    if (filter === "ACTIVE") return item.decision !== "REJECT";
    if (filter === "REJECTED") return item.decision === "REJECT";
    return true;
  }), [filter]);

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">Q</span><span>QuantOS</span><small>RESEARCH OS</small></div>
        <nav aria-label="Primary navigation">
          <button className="nav-item active"><span>◫</span> Research portfolio <b>6</b></button>
          <button className="nav-item"><span>◇</span> Committee queue <b>3</b></button>
          <button className="nav-item"><span>✓</span> Evidence registry</button>
          <button className="nav-item"><span>†</span> Research graveyard <b>3</b></button>
        </nav>
        <div className="sidebar-foot">
          <div className="system-line"><i /> System healthy</div>
          <p>DEMO MODE · LOCAL EVIDENCE</p>
          <div className="builder"><span>RK</span><div><strong>Independent lab</strong><small>1 builder + AI</small></div></div>
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div><p className="eyebrow">RESEARCH PORTFOLIO</p><h1>Capital follows evidence.</h1></div>
          <div className="top-actions"><span className="snapshot">Snapshot · Jul 17, 2026</span><button onClick={() => setCommitteeOpen(true)} className="primary">Run committee review <span>→</span></button></div>
        </header>

        <section className="scoreboard" aria-label="Portfolio summary">
          <div><span>EXPERIMENTS</span><strong>06</strong><small>Across 4 research families</small></div>
          <div><span>ACTIVE EVIDENCE</span><strong className="cyan">03</strong><small>1 qualified · 2 collecting</small></div>
          <div><span>REJECTED</span><strong className="coral">03</strong><small>Capital protected</small></div>
          <div><span>EVIDENCE INTEGRITY</span><strong className="green">94.3%</strong><small>23 / 24 checks passed</small></div>
        </section>

        <div className="content-grid">
          <section className="portfolio-panel">
            <div className="panel-heading">
              <div><h2>Experiment ledger</h2><p>Every hypothesis earns its next stage.</p></div>
              <div className="filters" aria-label="Filter experiments">
                {(["ALL", "ACTIVE", "REJECTED"] as const).map((value) => <button key={value} className={filter === value ? "selected" : ""} onClick={() => setFilter(value)}>{value}</button>)}
              </div>
            </div>
            <div className="table-head"><span>EXPERIMENT</span><span>STAGE</span><span>DECISION</span><span>UPDATED</span></div>
            <div className="experiment-list">
              {visible.map((item) => (
                <button key={item.id} className={`experiment-row ${selectedId === item.id ? "selected" : ""}`} onClick={() => setSelectedId(item.id)}>
                  <span className={`family family-${item.family.toLowerCase()}`}>{item.family.slice(0, 2)}</span>
                  <span className="experiment-name"><strong>{item.name}</strong><small>{item.family} · {item.market}</small></span>
                  <span className="stage">{item.stage}</span>
                  <span className={`decision decision-${item.decision.toLowerCase().replaceAll(" ", "-")}`}>{decisionLabel[item.decision]}</span>
                  <span className="updated">{item.updated}</span>
                  <span className="chevron">›</span>
                </button>
              ))}
            </div>
          </section>

          <aside className="detail-panel">
            <div className="detail-top">
              <div><p className="eyebrow">SELECTED EXPERIMENT</p><h2>{selected.name}</h2><p>{selected.family} · {selected.market}</p></div>
              <span className={`decision decision-${selected.decision.toLowerCase().replaceAll(" ", "-")}`}>{decisionLabel[selected.decision]}</span>
            </div>
            <div className="hypothesis"><span>HYPOTHESIS</span><p>{selected.hypothesis}</p></div>
            <div className="metric-grid">
              <div><span>SAMPLE</span><strong>{selected.sample}</strong></div>
              <div><span>NET EXPECTANCY</span><strong className={selected.expectancy.includes("−") ? "negative" : "positive"}>{selected.expectancy}</strong></div>
              <div><span>CAPACITY</span><strong>{selected.capacity}</strong></div>
              <div><span>FRICTION</span><strong>{selected.friction}</strong></div>
            </div>
            <div className="bar-group">
              <div><span>Evidence confidence</span><b>{selected.confidence}%</b></div><progress value={selected.confidence} max="100" />
              <div><span>Data integrity</span><b>{selected.integrity}%</b></div><progress className="integrity" value={selected.integrity} max="100" />
            </div>
            <div className="evidence-block"><span>EVIDENCE PACKAGE</span>{selected.evidence.map((e) => <div key={e}><i>✓</i>{e}<small>verified</small></div>)}</div>
            <div className="flags"><span>RISK FLAGS</span><div>{selected.flags.map((flag) => <b key={flag}>{flag}</b>)}</div></div>
            <div className="provenance"><span>SNAPSHOT HASH</span><code>{selected.hash}</code><b>IMMUTABLE</b></div>
            <button className="review-button" onClick={() => setCommitteeOpen(true)}>Open committee decision <span>→</span></button>
          </aside>
        </div>
      </section>

      {committeeOpen && <div className="modal-backdrop" role="presentation" onMouseDown={() => setCommitteeOpen(false)}>
        <section className="committee" role="dialog" aria-modal="true" aria-labelledby="committee-title" onMouseDown={(e) => e.stopPropagation()}>
          <button className="modal-close" aria-label="Close committee decision" onClick={() => setCommitteeOpen(false)}>×</button>
          <p className="eyebrow">AI INVESTMENT COMMITTEE · EVIDENCE-CONSTRAINED</p>
          <h2 id="committee-title">{selected.name}</h2>
          <div className={`verdict verdict-${selected.decision.toLowerCase().replaceAll(" ", "-")}`}><span>COMMITTEE DECISION</span><strong>{selected.decision}</strong></div>
          <p className="rationale">{selected.rationale}</p>
          <div className="citation-box"><span>DECISION BASIS</span>{selected.evidence.map((e, i) => <p key={e}><b>[{i + 1}]</b> {e}</p>)}</div>
          <div className="committee-foot"><span>Deterministic metrics computed before model review</span><span>Record {selected.hash}</span></div>
        </section>
      </div>}
    </main>
  );
}
