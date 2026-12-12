export type Lean = "ai" | "human" | "none";
export type Reliability = "높음" | "보통" | "낮음";
export type Kind = "text" | "document" | "screenshot" | "image";

export type Signal = {
  id: string;
  title: string;
  detail: string;
  lean: Lean;
  strength: number;
  weight: number;
  reliability: Reliability;
};

export type Span = {
  text: string;
  flagged: boolean;
  note: string;
};

export type ModelHit = {
  name: string;
  basis: string;
};

export type Field = {
  label: string;
  value: string;
};

export type AnalysisInput = {
  subject: string;
  passage: string;
  fields: Field[];
  warnings: string[];
  kind: Kind;
  extraSignals?: Signal[];
  strongNames?: ModelHit[];
};

export type Report = {
  subject: string;
  kindLabel: string;
  score: number;
  confidence: Reliability;
  headline: string;
  detail: string;
  models: ModelHit[];
  modelNote: string;
  signals: Signal[];
  spans: Span[];
  metaLines: string[];
  warnings: string[];
};
