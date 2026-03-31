export type ComponentType =
  | "text_card"
  | "comparison_table"
  | "chart"
  | "timeline"
  | "checklist"
  | "code_block";

export interface AICanvasResponse {
  component_type: ComponentType;
  title: string;
  summary?: string;
  data: Record<string, unknown>;
}

export interface DrillDown {
  id: string;
  label: string;
  value: number;
  question: string;
  answer: string | null;
}

export interface CanvasItem {
  id: string;
  response: AICanvasResponse;
  prompt: string;
  timestamp: number;
  notes?: string[];
  drillDowns?: DrillDown[];
}
