export type QuantOSDecision =
  | "CONDITIONAL_GO"
  | "CONTINUE_COLLECTING"
  | "REVIEW"
  | "REJECT";

/**
 * Canonical evidence contract used by adapters from every research family.
 * The UI currently ships curated snapshots; future adapters emit this shape.
 */
export interface ExperimentEvidence {
  schemaVersion: "1.0";
  experimentId: string;
  family: "ACE1" | "ACE2" | "ACE3" | "WalletEdge";
  name: string;
  hypothesis: string;
  market: string;
  stage: "RESEARCH" | "SANDBOX" | "PAPER" | "LIVE_EVIDENCE";
  metrics: {
    sampleSize: number;
    netExpectancyBps: number;
    estimatedCapacityUsd: number;
    frictionBps: number;
    evidenceConfidencePct: number;
    dataIntegrityPct: number;
  };
  sources: Array<{
    label: string;
    path: string;
    sha256: string;
    verified: boolean;
  }>;
  exclusions: Array<{ reason: string; count: number }>;
  riskFlags: string[];
  committee: {
    decision: QuantOSDecision;
    rationale: string;
    citedSourceIndexes: number[];
    missingEvidence: string[];
    reviewedAt: string;
    model: string;
  };
  snapshot: {
    sha256: string;
    createdAt: string;
    immutable: true;
  };
}
