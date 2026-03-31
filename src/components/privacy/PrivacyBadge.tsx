"use client";

import { Shield, Trash2, Settings } from "lucide-react";
import { useCanvasStore } from "@/lib/canvas/store";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function PrivacyBadge() {
  const { apiKey, provider, forgetEverything, setShowSetup } = useCanvasStore();
  const [showMenu, setShowMenu] = useState(false);
  const [confirmForget, setConfirmForget] = useState(false);

  if (!apiKey) return null;

  return (
    <div className="fixed top-4 right-4 z-50">
      <button
        onClick={() => setShowMenu(!showMenu)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/60 backdrop-blur-xl border border-white/50 text-xs text-muted-foreground hover:text-foreground transition-colors shadow-sm"
      >
        <Shield className="w-3 h-3" />
        <span>Local only</span>
        <span className="text-muted-foreground/50">·</span>
        <span className="capitalize">{provider}</span>
      </button>

      <AnimatePresence>
        {showMenu && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2 w-48 bg-white/80 backdrop-blur-xl border border-white/50 rounded-xl shadow-xl overflow-hidden"
          >
            <button
              onClick={() => { setShowSetup(true); setShowMenu(false); }}
              className="w-full flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-muted transition-colors"
            >
              <Settings className="w-3.5 h-3.5" />
              Settings
            </button>
            {!confirmForget ? (
              <button
                onClick={() => setConfirmForget(true)}
                className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-destructive hover:bg-muted transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Forget Everything
              </button>
            ) : (
              <button
                onClick={() => { forgetEverything(); setShowMenu(false); setConfirmForget(false); }}
                className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-destructive bg-destructive/10 font-medium"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Confirm — Delete All
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
