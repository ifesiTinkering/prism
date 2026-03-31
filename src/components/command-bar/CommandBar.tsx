"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Loader2, Sparkles } from "lucide-react";
import { useCanvasStore } from "@/lib/canvas/store";

export function CommandBar() {
  const [input, setInput] = useState("");
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { isLoading, apiKey, setShowSetup, addItem, setLoading, items, provider, pendingPrompt, setPendingPrompt } = useCanvasStore();

  // Handle suggestion chip clicks
  useEffect(() => {
    if (pendingPrompt) {
      setInput(pendingPrompt);
      setPendingPrompt("");
      inputRef.current?.focus();
    }
  }, [pendingPrompt, setPendingPrompt]);

  const handleSubmit = useCallback(async () => {
    if (!input.trim() || isLoading) return;

    if (!apiKey) {
      setShowSetup(true);
      return;
    }

    const prompt = input.trim();
    setInput("");
    setLoading(true);

    try {
      // Build canvas context for the AI
      const canvasContext = items.length > 0
        ? items.map((item) => `[${item.response.component_type}] "${item.response.title}" — prompt: "${item.prompt}"`).join("\n")
        : undefined;

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, apiKey, provider, canvasContext }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Request failed");
      }

      const data = await res.json();
      addItem({
        id: crypto.randomUUID(),
        response: data,
        prompt,
        timestamp: Date.now(),
      });
    } catch (err) {
      addItem({
        id: crypto.randomUUID(),
        response: {
          component_type: "text_card",
          title: "Error",
          data: { content: `Something went wrong: ${err instanceof Error ? err.message : "Unknown error"}. Check your API key and try again.` },
        },
        prompt,
        timestamp: Date.now(),
      });
    } finally {
      setLoading(false);
    }
  }, [input, isLoading, apiKey, setShowSetup, addItem, setLoading, items, provider]);

  // Cmd+K shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <motion.div
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-[640px] px-4"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.4 }}
    >
      <div
        className={`flex items-center gap-3 bg-white/70 backdrop-blur-2xl border rounded-2xl px-4 py-3 shadow-2xl shadow-black/8 transition-all duration-200 ${
          focused ? "border-primary/30 ring-1 ring-primary/10" : "border-white/50"
        }`}
      >
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
            >
              <Loader2 className="w-4 h-4 text-muted-foreground animate-spin" />
            </motion.div>
          ) : (
            <motion.div
              key="sparkle"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
            >
              <Sparkles className="w-4 h-4 text-muted-foreground/50" />
            </motion.div>
          )}
        </AnimatePresence>

        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          placeholder={isLoading ? "Thinking..." : "Ask anything... ⌘K"}
          disabled={isLoading}
          className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none disabled:opacity-50"
        />

        <button
          onClick={handleSubmit}
          disabled={isLoading || !input.trim()}
          className="flex-shrink-0 p-1.5 rounded-lg hover:bg-muted transition-colors disabled:opacity-30"
        >
          <Send className="w-4 h-4 text-foreground" />
        </button>
      </div>

      {!apiKey && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center text-xs text-muted-foreground/50 mt-2"
        >
          <button onClick={() => setShowSetup(true)} className="underline hover:text-muted-foreground transition-colors">
            Add your API key
          </button>{" "}
          to get started
        </motion.p>
      )}
    </motion.div>
  );
}
