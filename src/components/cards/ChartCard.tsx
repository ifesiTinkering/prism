"use client";

import { useState } from "react";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { ChartTooltip } from "./chart/ChartTooltip";
import { DrillDownInput } from "./chart/DrillDownInput";
import { DrillDownList } from "./chart/DrillDownList";
import type { DrillDown } from "@/types/canvas";

// Sigma design system colors
const COLORS = ["#0091FF", "#30D158", "#FF9230", "#6B5DFF", "#00D2E0"];

interface ChartCardProps {
  data: {
    chart_type: "bar" | "line" | "pie";
    labels: string[];
    datasets: { label: string; data: number[] }[];
  };
  itemId?: string;
  prompt?: string;
  drillDowns?: DrillDown[];
}

export function ChartCard({ data, itemId, prompt, drillDowns = [] }: ChartCardProps) {
  const [selectedPoint, setSelectedPoint] = useState<{ label: string; value: number } | null>(null);

  const chartData = data.labels.map((label, i) => {
    const point: Record<string, string | number> = { name: label };
    data.datasets.forEach((ds) => {
      point[ds.label] = ds.data[i];
    });
    return point;
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleBarClick = (entry: any) => {
    if (!itemId) return;
    const label = entry?.name || entry?.payload?.name || "";
    const value = entry?.value || Object.values(entry?.payload || {}).find((v): v is number => typeof v === "number" && v > 0) || 0;
    setSelectedPoint({ label, value: value as number });
  };

  const gridStroke = "#D6D5D4";
  const axisStroke = "#939292";

  if (data.chart_type === "pie") {
    const pieData = data.labels.map((label, i) => ({
      name: label,
      value: data.datasets[0]?.data[i] || 0,
    }));

    return (
      <div onMouseDown={(e) => e.stopPropagation()}>
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              outerRadius={80}
              dataKey="value"
              label={({ name }) => name}
              onClick={(_, index) => {
                if (!itemId) return;
                const d = pieData[index];
                setSelectedPoint({ label: d.name, value: d.value });
              }}
              cursor={itemId ? "pointer" : undefined}
            >
              {pieData.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<ChartTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        {itemId && selectedPoint && (
          <DrillDownInput
            itemId={itemId}
            dataLabel={selectedPoint.label}
            dataValue={selectedPoint.value}
            parentPrompt={prompt || ""}
            onClose={() => setSelectedPoint(null)}
          />
        )}
        {itemId && <DrillDownList drillDowns={drillDowns} />}
      </div>
    );
  }

  if (data.chart_type === "line") {
    return (
      <div onMouseDown={(e) => e.stopPropagation()}>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke={axisStroke} />
            <YAxis tick={{ fontSize: 12 }} stroke={axisStroke} />
            <Tooltip content={<ChartTooltip />} />
            <Legend />
            {data.datasets.map((ds, i) => (
              <Line
                key={i}
                type="monotone"
                dataKey={ds.label}
                stroke={COLORS[i % COLORS.length]}
                strokeWidth={2}
                dot={{ r: 5, cursor: itemId ? "pointer" : undefined }}
                activeDot={{
                  r: 8,
                  cursor: itemId ? "pointer" : undefined,
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  onClick: (_: any, payload: any) => {
                    if (!itemId) return;
                    const p = payload?.payload || {};
                    const label = p.name || "";
                    const value = (p[ds.label] as number) || 0;
                    setSelectedPoint({ label, value });
                  },
                }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>

        {itemId && selectedPoint && (
          <DrillDownInput
            itemId={itemId}
            dataLabel={selectedPoint.label}
            dataValue={selectedPoint.value}
            parentPrompt={prompt || ""}
            onClose={() => setSelectedPoint(null)}
          />
        )}
        {itemId && <DrillDownList drillDowns={drillDowns} />}
      </div>
    );
  }

  // Bar chart (default)
  return (
    <div onMouseDown={(e) => e.stopPropagation()}>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
          <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke={axisStroke} />
          <YAxis tick={{ fontSize: 12 }} stroke={axisStroke} />
          <Tooltip content={<ChartTooltip />} />
          <Legend />
          {data.datasets.map((ds, i) => (
            <Bar
              key={i}
              dataKey={ds.label}
              fill={COLORS[i % COLORS.length]}
              radius={[4, 4, 0, 0]}
              cursor={itemId ? "pointer" : undefined}
              onClick={(entry) => handleBarClick(entry)}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>

      {itemId && selectedPoint && (
        <DrillDownInput
          itemId={itemId}
          dataLabel={selectedPoint.label}
          dataValue={selectedPoint.value}
          parentPrompt={prompt || ""}
          onClose={() => setSelectedPoint(null)}
        />
      )}
      {itemId && <DrillDownList drillDowns={drillDowns} />}
    </div>
  );
}
