"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Loader2, MessageSquare } from "lucide-react";
import type { DrillDown } from "@/types/canvas";

interface DrillDownListProps {
  drillDowns: DrillDown[];
}

export function DrillDownList({ drillDowns }: DrillDownListProps) {
  if (drillDowns.length === 0) return null;

  return (
    <div className="mt-3 space-y-2" onMouseDown={(e) => e.stopPropagation()}>
      <AnimatePresence>
        {drillDowns.map((dd) => (
          <motion.div
            key={dd.id}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-lg border border-border/50 bg-muted/30 p-2.5"
          >
            {/* Question */}
            <div className="flex items-start gap-2 mb-1.5">
              <MessageSquare className="w-3 h-3 text-[#0088FF] mt-0.5 flex-shrink-0" />
              <p className="text-xs text-foreground font-medium">{dd.question}</p>
            </div>
            <p className="text-[10px] text-muted-foreground mb-1.5">
              Re: {dd.label} — {dd.value.toLocaleString()}
            </p>

            {/* Answer */}
            {dd.answer === null ? (
              <div className="flex items-center gap-2 py-1">
                <Loader2 className="w-3 h-3 animate-spin text-[#0088FF]" />
                <span className="text-xs text-muted-foreground">Thinking...</span>
              </div>
            ) : (
              <p className="text-xs text-muted-foreground leading-relaxed">{dd.answer}</p>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
