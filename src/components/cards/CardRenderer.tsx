"use client";

import type { AICanvasResponse, DrillDown } from "@/types/canvas";
import { TextCard } from "./TextCard";
import { ComparisonTable } from "./ComparisonTable";
import { ChartCard } from "./ChartCard";
import { TimelineCard } from "./TimelineCard";
import { ChecklistCard } from "./ChecklistCard";
import { CodeBlockCard } from "./CodeBlockCard";

interface CardRendererProps {
  response: AICanvasResponse;
  itemId?: string;
  prompt?: string;
  drillDowns?: DrillDown[];
}

export function CardRenderer({ response, itemId, prompt, drillDowns }: CardRendererProps) {
  const { component_type, data } = response;

  switch (component_type) {
    case "text_card":
      return <TextCard data={data as { content: string }} />;
    case "comparison_table":
      return <ComparisonTable data={data as { columns: string[]; rows: string[][] }} />;
    case "chart":
      return (
        <ChartCard
          data={data as { chart_type: "bar" | "line" | "pie"; labels: string[]; datasets: { label: string; data: number[] }[] }}
          itemId={itemId}
          prompt={prompt}
          drillDowns={drillDowns}
        />
      );
    case "timeline":
      return <TimelineCard data={data as { events: { date: string; title: string; description: string }[] }} />;
    case "checklist":
      return <ChecklistCard data={data as { items: { text: string; checked: boolean }[] }} />;
    case "code_block":
      return <CodeBlockCard data={data as { language: string; code: string }} />;
    default:
      return <TextCard data={{ content: JSON.stringify(data, null, 2) }} />;
  }
}
