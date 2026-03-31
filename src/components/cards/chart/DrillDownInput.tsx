"use client";

import { useState } from "react";
import { Send, Loader2, X } from "lucide-react";
import { motion } from "framer-motion";
import { useCanvasStore } from "@/lib/canvas/store";

interface DrillDownInputProps {
  itemId: string;
  dataLabel: string;
  dataValue: number;
  parentPrompt: string;
  onClose: () => void;
}

export function DrillDownInput({ itemId, dataLabel, dataValue, parentPrompt, onClose }: DrillDownInputProps) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const { apiKey, provider, addDrillDown, updateDrillDownAnswer } = useCanvasStore();

  const handleSubmit = async () => {
    if (!input.trim() || loading) return;

    const drillDownId = crypto.randomUUID();
    const question = input.trim();
    setInput("");

    addDrillDown(itemId, {
      id: drillDownId,
      label: dataLabel,
      value: dataValue,
      question,
      answer: null,
    });

    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Regarding the data point "${dataLabel}" with value ${dataValue} in the context of "${parentPrompt}": ${question}`,
          apiKey,
          provider,
          mode: "drilldown",
        }),
      });

      if (!res.ok) throw new Error("Request failed");
      const data = await res.json();
      updateDrillDownAnswer(itemId, drillDownId, data.answer || data.data?.content || JSON.stringify(data));
    } catch {
      updateDrillDownAnswer(itemId, drillDownId, "Sorry, couldn't get an answer. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-3 rounded-xl border border-primary/20 bg-primary/5 p-3"
      onMouseDown={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs font-medium text-primary">
          Exploring: {dataLabel} — {dataValue.toLocaleString()}
        </p>
        <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
          <X className="w-3 h-3" />
        </button>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          placeholder="What happened here? Why this number?"
          disabled={loading}
          className="flex-1 bg-white/60 rounded-lg px-2.5 py-1.5 text-xs text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary/30 disabled:opacity-50 border border-border/50"
        />
        <button
          onClick={handleSubmit}
          disabled={loading || !input.trim()}
          className="p-1.5 rounded-lg hover:bg-primary/10 transition-colors disabled:opacity-30"
        >
          {loading ? (
            <Loader2 className="w-3 h-3 animate-spin text-primary" />
          ) : (
            <Send className="w-3 h-3 text-primary" />
          )}
        </button>
      </div>
    </motion.div>
  );
}
