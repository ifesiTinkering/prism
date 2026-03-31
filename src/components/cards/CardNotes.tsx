"use client";

import { useState } from "react";
import { StickyNote, X, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCanvasStore } from "@/lib/canvas/store";

interface CardNotesProps {
  itemId: string;
  notes: string[];
}

export function CardNotes({ itemId, notes }: CardNotesProps) {
  const [expanded, setExpanded] = useState(false);
  const [input, setInput] = useState("");
  const { addNote, removeNote } = useCanvasStore();

  const handleAdd = () => {
    if (!input.trim()) return;
    addNote(itemId, input.trim());
    setInput("");
  };

  return (
    <div className="border-t border-border/50" onMouseDown={(e) => e.stopPropagation()}>
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-2 px-4 py-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
      >
        <StickyNote className="w-3 h-3" />
        <span>{notes.length > 0 ? `${notes.length} note${notes.length > 1 ? "s" : ""}` : "Add a note"}</span>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-3 space-y-2">
              {/* Existing notes */}
              {notes.map((note, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2 px-2.5 py-1.5 rounded-lg bg-amber-50 border border-amber-200"
                >
                  <p className="text-xs text-amber-800 flex-1 leading-relaxed">{note}</p>
                  <button
                    onClick={() => removeNote(itemId, i)}
                    className="text-amber-400 hover:text-amber-600 transition-colors flex-shrink-0 mt-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}

              {/* Add note input */}
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAdd()}
                  placeholder="Type a note..."
                  className="flex-1 bg-muted/50 rounded-lg px-2.5 py-1.5 text-xs text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary/30"
                />
                <button
                  onClick={handleAdd}
                  disabled={!input.trim()}
                  className="p-1.5 rounded-lg hover:bg-muted transition-colors disabled:opacity-30"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
