"use client";

import { memo } from "react";
import { Handle, Position } from "@xyflow/react";
import { motion } from "framer-motion";
import { X, MessageSquare } from "lucide-react";
import { CardRenderer } from "@/components/cards/CardRenderer";
import { CardNotes } from "@/components/cards/CardNotes";
import type { CanvasItem } from "@/types/canvas";
import { useCanvasStore } from "@/lib/canvas/store";

const COMPONENT_ICONS: Record<string, string> = {
  text_card: "Aa",
  comparison_table: "⊞",
  chart: "📊",
  timeline: "◎",
  checklist: "☑",
  code_block: "</>",
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function CanvasNodeComponent({ data }: { data: any }) {
  const removeItem = useCanvasStore((s) => s.removeItem);
  // Re-read from store to get live updates (notes, drilldowns)
  const item = useCanvasStore((s) => s.items.find((i) => i.id === data.id)) || (data as CanvasItem);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="bg-white/72 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg shadow-black/8 w-[400px] overflow-hidden group"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border/50">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="text-xs font-mono text-muted-foreground/70 flex-shrink-0">
            {COMPONENT_ICONS[item.response.component_type] || "◉"}
          </span>
          <h3 className="text-sm font-semibold truncate">{item.response.title}</h3>
        </div>
        <button
          onClick={() => removeItem(item.id)}
          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-muted rounded"
        >
          <X className="w-3.5 h-3.5 text-muted-foreground" />
        </button>
      </div>

      {/* Prompt */}
      <div className="px-4 py-2 bg-muted/30 flex items-center gap-2">
        <MessageSquare className="w-3 h-3 text-muted-foreground/50 flex-shrink-0" />
        <p className="text-xs text-muted-foreground/70 truncate">{item.prompt}</p>
      </div>

      {/* Content */}
      <div className="px-4 py-4">
        <CardRenderer
          response={item.response}
          itemId={item.id}
          prompt={item.prompt}
          drillDowns={item.drillDowns}
        />
      </div>

      {item.response.summary && (
        <div className="px-4 pb-3">
          <p className="text-xs text-muted-foreground/60 italic">{item.response.summary}</p>
        </div>
      )}

      {/* Notes */}
      <CardNotes itemId={item.id} notes={item.notes || []} />

      <Handle type="target" position={Position.Top} className="!bg-border !w-2 !h-2" />
      <Handle type="source" position={Position.Bottom} className="!bg-border !w-2 !h-2" />
    </motion.div>
  );
}

export const CanvasNode = memo(CanvasNodeComponent);
