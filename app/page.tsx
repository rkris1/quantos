"use client";

import { useEffect, useMemo, useState } from "react";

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
  sourcePath: string;
  exclusions: string;
  missingEvidence: string[];
  killedBy?: string;
  capitalProtected?: string;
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
    sourcePath: "evidence/ace1-funding-divergence.json",
    exclusions: "18 duplicate or stale signals",
    missingEvidence: ["Independent live regime sample", "Paper fills under stressed volatility"],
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
    sourcePath: "evidence/ace1-crowded-long.json",
    exclusions: "11 signals outside liquidity gate",
    missingEvidence: ["206 additional qualified signals", "Tighter confidence interval"],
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
    sourcePath: "evidence/ace2-ofi-microstructure.json",
    exclusions: "63 fills with incomplete queue state",
    missingEvidence: ["Independent contract-selection audit"],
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
    sourcePath: "evidence/walletedge-evm.json",
    exclusions: "71 wallets failed activity and liquidity gates",
    missingEvidence: [],
    killedBy: "Latency + execution friction",
    capitalProtected: "$18k engineering estimate",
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
    sourcePath: "evidence/ace3-altcoin-ta.json",
    exclusions: "412 trades outside walk-forward windows",
    missingEvidence: [],
    killedBy: "Negative net EV after costs",
    capitalProtected: "$25k pilot allocation",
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
    sourcePath: "evidence/ace3-protocol-incentives.json",
    exclusions: "9 protocols failed custody constraints",
    missingEvidence: [],
    killedBy: "Weak risk-adjusted return",
    capitalProtected: "$40k operational budget",
  },
];

const decisionLabel: Record<Decision, string> = {
  "CONDITIONAL GO": "Conditional go",
  "CONTINUE COLLECTING": "Collecting",
  REVIEW: "In review",
  REJECT: "Rejected",
};

const experimentStory: Record<string, { question: string; finding: string; meaning: string; next: string }> = {
  "ace1-funding": {
    question: "Can extreme funding reveal overcrowded futures positions before they unwind?",
    finding: "The signal retains +18.4 bps after modeled costs, but most evidence comes from only two volatility regimes.",
    meaning: "Promising enough to preserve, not proven enough to receive unrestricted capital.",
    next: "Collect an independent live sample through a new market regime.",
  },
  "ace1-crowded": {
    question: "Does exhausted momentum make crowded long positions vulnerable to reversal?",
    finding: "Directionally positive, but only 94 qualified signals leave a wide confidence interval.",
    meaning: "The idea may be real; the current evidence cannot distinguish signal from luck.",
    next: "Reach 300 qualified signals before another promotion review.",
  },
  "ace2-ofi": {
    question: "Can order-flow imbalance predict short-horizon moves in event markets?",
    finding: "Recorded fills show positive net expectancy, with limited capacity and possible selection bias.",
    meaning: "Economically interesting, but an independent audit must challenge how contracts were selected.",
    next: "Complete the selection-bias audit before expanding exposure.",
  },
  "walletedge-evm": {
    question: "Can profitable on-chain wallets be identified and followed before their edge disappears?",
    finding: "Wallet returns look attractive in isolation, but detection latency and 21.6 bps of friction overwhelm the usable edge.",
    meaning: "The strategy is technically possible and commercially weak—the exact kind of false promise QuantOS should stop.",
    next: "Archive the strategy and retain its latency research for future systems.",
  },
  "ace3-ta": {
    question: "Can a technical-indicator ensemble generalize across liquid altcoins?",
    finding: "6,208 trades produce negative net expectancy after fees, while parameters change across test windows.",
    meaning: "The apparent gross performance was cost-sensitive and overfit.",
    next: "Reject this family; do not spend capital tuning it further.",
  },
  "ace3-incentives": {
    question: "Do new protocol incentives create repeatable, scalable yield opportunities?",
    finding: "Incremental yield does not compensate for contract, bridge, custody, and operational risk.",
    meaning: "A positive headline yield is not the same as an investable opportunity.",
    next: "Archive the research and reuse the operational-risk framework.",
  },
};

const analysisStages = [
  { label: "Locking evidence snapshot", detail: "Freeze inputs so the conclusion can be reproduced." },
  { label: "Recomputing economics", detail: "Apply fees, latency, slippage, capacity, and throughput." },
  { label: "Challenging the hypothesis", detail: "Search for weak samples, regime dependence, and selection bias." },
  { label: "Applying promotion gates", detail: "Compare the surviving evidence with predefined capital rules." },
];

export default function Home() {
  const [view, setView] = useState<"PORTFOLIO" | "QUEUE" | "EVIDENCE" | "GRAVEYARD">("PORTFOLIO");
  const [selectedId, setSelectedId] = useState(experiments[0].id);
  const [filter, setFilter] = useState<"ALL" | "ACTIVE" | "REJECTED">("ALL");
  const [committeeOpen, setCommitteeOpen] = useState(false);
  const [committeeStage, setCommitteeStage] = useState(4);
  const selected = experiments.find((item) => item.id === selectedId) ?? experiments[0];
  const visible = useMemo(() => experiments.filter((item) => {
    if (filter === "ACTIVE") return item.decision !== "REJECT";
    if (filter === "REJECTED") return item.decision === "REJECT";
    return true;
  }), [filter]);

  const rejected = experiments.filter((item) => item.decision === "REJECT");
  const selectedStory = experimentStory[selected.id];
  const openCommittee = () => {
    setCommitteeOpen(true);
    setCommitteeStage(0);
  };

  useEffect(() => {
    if (!committeeOpen || committeeStage >= analysisStages.length) return;
    const timer = window.setTimeout(() => setCommitteeStage((stage) => stage + 1), 820);
    return () => window.clearTimeout(timer);
  }, [committeeOpen, committeeStage, selectedId]);

  const selectView = (next: typeof view) => {
    setView(next);
    if (next === "GRAVEYARD") setFilter("REJECTED");
  };

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">Q</span><span>QuantOS</span><small>AI RESEARCH LAB</small></div>
        <nav aria-label="Primary navigation">
          <button className={`nav-item ${view === "PORTFOLIO" ? "active" : ""}`} onClick={() => selectView("PORTFOLIO")}><span>01</span> Research portfolio <b>6</b></button>
          <button className={`nav-item ${view === "QUEUE" ? "active" : ""}`} onClick={() => selectView("QUEUE")}><span>02</span> Committee queue <b>3</b></button>
          <button className={`nav-item ${view === "EVIDENCE" ? "active" : ""}`} onClick={() => selectView("EVIDENCE")}><span>03</span> Evidence registry</button>
          <button className={`nav-item ${view === "GRAVEYARD" ? "active" : ""}`} onClick={() => selectView("GRAVEYARD")}><span>04</span> Research graveyard <b>3</b></button>
        </nav>
        <div className="sidebar-foot">
          <div className="system-line"><i /> Evidence layer ready</div>
          <p>BUILD WEEK DEMO · VERIFIED SNAPSHOTS</p>
          <div className="builder"><span>RK</span><div><strong>Independent lab</strong><small>1 builder + AI</small></div></div>
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div><p className="eyebrow">QUANTOS · {view.replace("_", " ")}</p><h1>{view === "GRAVEYARD" ? "Every no compounds knowledge." : view === "EVIDENCE" ? "Trust the record, then the rationale." : view === "QUEUE" ? "Judgment begins after measurement." : "Capital follows evidence."}</h1><p className="hero-support">An AI-native research organization built by one independent engineer.</p></div>
          <div className="top-actions"><span className="snapshot">Snapshot · Jul 17, 2026</span><button onClick={openCommittee} className="primary">Analyze selected experiment <span>→</span></button></div>
        </header>

        <section className="scoreboard" aria-label="Portfolio summary">
          <div><span>EXPERIMENTS</span><strong>06</strong><small>Across 4 research families</small></div>
          <div><span>ACTIVE EVIDENCE</span><strong className="cyan">03</strong><small>1 qualified · 2 collecting</small></div>
          <div><span>REJECTED</span><strong className="coral">03</strong><small>Capital protected</small></div>
          <div><span>EVIDENCE INTEGRITY</span><strong className="green">94.3%</strong><small>23 / 24 checks passed</small></div>
        </section>

        {view === "PORTFOLIO" && <div className="content-grid">
          <section className="portfolio-panel">
            <div className="panel-heading">
              <div><h2>Research portfolio</h2><p>Six questions. Six evidence packages. No result hidden.</p></div>
              <div className="filters" aria-label="Filter experiments">
                {(["ALL", "ACTIVE", "REJECTED"] as const).map((value) => <button key={value} className={filter === value ? "selected" : ""} onClick={() => setFilter(value)}>{value}</button>)}
              </div>
            </div>
            <div className="experiment-list portfolio-cards">
              {visible.map((item) => (
                <button key={item.id} className={`experiment-row ${selectedId === item.id ? "selected" : ""}`} onClick={() => setSelectedId(item.id)}>
                  <span className={`family family-${item.family.toLowerCase()}`}>{item.family.slice(0, 2)}</span>
                  <span className="experiment-name"><small>{item.family} · {item.market}</small><strong>{item.name}</strong><em>{experimentStory[item.id].question}</em><span className="row-finding">{experimentStory[item.id].finding}</span></span>
                  <span className="row-outcome"><small>QUANTOS DECISION</small><span className={`decision decision-${item.decision.toLowerCase().replaceAll(" ", "-")}`}>{decisionLabel[item.decision]}</span><b>{item.expectancy} net</b></span>
                  <span className="chevron">›</span>
                </button>
              ))}
            </div>
          </section>

          <aside className="detail-panel">
            <div className="detail-top">
              <div><p className="eyebrow">RESEARCH BRIEF</p><h2>{selected.name}</h2><p>{selected.family} · {selected.market}</p></div>
              <span className={`decision decision-${selected.decision.toLowerCase().replaceAll(" ", "-")}`}>{decisionLabel[selected.decision]}</span>
            </div>
            <div className="brief-question"><span>THE QUESTION</span><p>{selectedStory.question}</p></div>
            <div className="brief-finding"><span>WHAT THE EVIDENCE SAYS</span><p>{selectedStory.finding}</p></div>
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
            <div className="meaning-block"><span>WHY IT MATTERS</span><p>{selectedStory.meaning}</p></div>
            <div className="evidence-block"><span>WHAT QUANTOS CHECKED</span>{selected.evidence.map((e) => <div key={e}><i>✓</i>{e}<small>verified</small></div>)}</div>
            <div className="flags"><span>RISK FLAGS</span><div>{selected.flags.map((flag) => <b key={flag}>{flag}</b>)}</div></div>
            <div className="provenance"><span>SNAPSHOT HASH</span><code>{selected.hash}</code><b>IMMUTABLE</b></div>
            <button className="review-button" onClick={openCommittee}>Run the evidence review <span>→</span></button>
          </aside>
        </div>}

        {view === "QUEUE" && <section className="single-panel">
          <div className="section-intro"><div><p className="eyebrow">THREE RECORDS REQUIRE JUDGMENT</p><h2>Committee queue</h2></div><p>Deterministic metrics are locked before the model sees the evidence package.</p></div>
          <div className="queue-grid">{experiments.filter((item) => item.decision !== "REJECT").map((item, index) => <article className="queue-card" key={item.id}>
            <div className="queue-order">0{index + 1}</div><span className={`decision decision-${item.decision.toLowerCase().replaceAll(" ", "-")}`}>{decisionLabel[item.decision]}</span>
            <h3>{item.name}</h3><p>{item.hypothesis}</p>
            <dl><div><dt>Net EV</dt><dd>{item.expectancy}</dd></div><div><dt>Confidence</dt><dd>{item.confidence}%</dd></div><div><dt>Open evidence</dt><dd>{item.missingEvidence.length}</dd></div></dl>
            <button onClick={() => { setSelectedId(item.id); openCommittee(); }}>Review evidence <span>→</span></button>
          </article>)}</div>
        </section>}

        {view === "EVIDENCE" && <section className="single-panel">
          <div className="section-intro"><div><p className="eyebrow">SANITIZED · LOCAL · READ ONLY</p><h2>Evidence registry</h2></div><p>Six normalized snapshots. No exchange connections, accounts, keys, or live capital.</p></div>
          <div className="registry-head"><span>RECORD</span><span>SOURCE</span><span>CHECKS</span><span>SNAPSHOT</span></div>
          <div className="registry-list">{experiments.map((item) => <button key={item.id} onClick={() => { setSelectedId(item.id); setView("PORTFOLIO"); }}>
            <span><strong>{item.name}</strong><small>Schema v1.0 · {item.family}</small></span><code>{item.sourcePath}</code><span className="check-pass">✓ VERIFIED</span><code>{item.hash}</code>
          </button>)}</div>
          <div className="audit-strip"><div><span>24</span><small>DETERMINISTIC CHECKS</small></div><div><span>23</span><small>PASSED</small></div><div><span>01</span><small>DISCLOSED WARNING</small></div><div><span>100%</span><small>PROVENANCE ATTACHED</small></div></div>
        </section>}

        {view === "GRAVEYARD" && <section className="single-panel graveyard-panel">
          <div className="section-intro"><div><p className="eyebrow">RESEARCH GRAVEYARD</p><h2>Ideas that did not deserve capital</h2></div><p>Rejection is a durable research output, not a hidden failure.</p></div>
          <div className="graveyard-summary"><strong>03</strong><span>hypotheses rejected</span><strong>$83k</strong><span>capital and effort protected</span></div>
          <div className="graveyard-grid">{rejected.map((item) => <article key={item.id}>
            <div className="grave-marker">×</div><p className="eyebrow">{item.family} · {item.market}</p><h3>{item.name}</h3><p>{item.rationale}</p>
            <dl><div><dt>KILLED BY</dt><dd>{item.killedBy}</dd></div><div><dt>PROTECTED</dt><dd>{item.capitalProtected}</dd></div><div><dt>RECORD</dt><dd>{item.hash}</dd></div></dl>
            <button onClick={() => { setSelectedId(item.id); setView("PORTFOLIO"); }}>Inspect retained evidence →</button>
          </article>)}</div>
        </section>}
      </section>

      {committeeOpen && <div className="modal-backdrop" role="presentation">
        <section className={`committee ${committeeStage >= analysisStages.length ? "decision-revealed" : "analysis-running"}`} role="dialog" aria-modal="true" aria-labelledby="committee-title">
          <button className="modal-close" aria-label="Close committee decision" onClick={() => setCommitteeOpen(false)}>×</button>
          {committeeStage < analysisStages.length ? <div className="analysis-experience">
            <p className="eyebrow">QUANTOS EVIDENCE REVIEW</p><h2 id="committee-title">Should <em>{selected.name}</em> receive more capital?</h2>
            <div className="analysis-progress"><i style={{width:`${((committeeStage + 1) / analysisStages.length) * 100}%`}} /></div>
            <div className="analysis-layout"><div className="analysis-live"><span>NOW ANALYZING</span><strong>{analysisStages[committeeStage].label}</strong><p>{analysisStages[committeeStage].detail}</p><div className="analysis-numbers"><b>{selected.sample}<small>sample</small></b><b>{selected.expectancy}<small>net expectancy</small></b><b>{selected.friction}<small>modeled friction</small></b></div></div>
            <ol>{analysisStages.map((stage, index) => <li className={index < committeeStage ? "complete" : index === committeeStage ? "active" : ""} key={stage.label}><span>{index < committeeStage ? "✓" : `0${index + 1}`}</span><div><strong>{stage.label}</strong><small>{index < committeeStage ? "Check complete" : index === committeeStage ? "Working…" : "Waiting"}</small></div></li>)}</ol></div>
          </div> : <div className="decision-experience">
            <p className="eyebrow">EVIDENCE REVIEW COMPLETE</p><h2 id="committee-title">{selected.name}</h2>
            <div className={`verdict verdict-${selected.decision.toLowerCase().replaceAll(" ", "-")}`}><span>CAPITAL DECISION</span><strong>{selected.decision}</strong><small>{selectedStory.meaning}</small></div>
            <div className="decision-grid"><div><span>WHY</span><p className="rationale">{selected.rationale}</p><div className="next-action"><span>NEXT ACTION</span><strong>{selectedStory.next}</strong></div></div><div className="citation-box"><span>EVIDENCE THAT DROVE THE DECISION</span>{selected.evidence.map((e, i) => <p key={e}><b>0{i + 1}</b> {e}</p>)}<div className="decision-metrics"><b>{selected.confidence}%<small>confidence</small></b><b>{selected.integrity}%<small>integrity</small></b></div></div></div>
            {selected.missingEvidence.length > 0 && <div className="missing-box"><span>REQUIRED BEFORE PROMOTION</span>{selected.missingEvidence.map((item) => <p key={item}>— {item}</p>)}</div>}
            <div className="committee-foot"><span>Metrics computed before AI review</span><span>Immutable record {selected.hash}</span><button onClick={() => setCommitteeStage(0)}>Run again</button></div>
          </div>}
        </section>
      </div>}
    </main>
  );
}
