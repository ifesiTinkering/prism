"use client";

import { useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  useNodesState,
  useEdgesState,
  BackgroundVariant,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useCanvasStore } from "@/lib/canvas/store";
import { CanvasNode } from "./CanvasNode";
import type { CanvasItem } from "@/types/canvas";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const nodeTypes: Record<string, any> = {
  canvasCard: CanvasNode,
};

function getGridPosition(index: number): { x: number; y: number } {
  const cols = 3;
  const colWidth = 440;
  const rowHeight = 400;
  const col = index % cols;
  const row = Math.floor(index / cols);
  return {
    x: col * colWidth + 50,
    y: row * rowHeight + 50,
  };
}

export function Canvas() {
  const items = useCanvasStore((s) => s.items);
  const isLoading = useCanvasStore((s) => s.isLoading);

  const nodes = useMemo(
    () =>
      items.map((item: CanvasItem, i: number) => ({
        id: item.id,
        type: "canvasCard",
        position: getGridPosition(i),
        data: { ...item } as Record<string, unknown>,
      })),
    [items]
  );

  const [, , onNodesChange] = useNodesState(nodes);
  const [edges, , onEdgesChange] = useEdgesState([]);

  return (
    <div className="w-full h-full relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView={items.length > 0}
        fitViewOptions={{ padding: 0.3 }}
        minZoom={0.2}
        maxZoom={2}
        defaultViewport={{ x: 0, y: 0, zoom: 0.8 }}
        className="bg-background"
        proOptions={{ hideAttribution: true }}
      >
        <Background variant={BackgroundVariant.Dots} gap={24} size={1} color="#D6D5D4" />
        <Controls
          className="!bg-white/70 !backdrop-blur-xl !border-white/50 !rounded-xl !shadow-lg !bottom-20 [&>button]:!bg-transparent [&>button]:!border-border/30 [&>button]:!text-foreground [&>button]:hover:!bg-white/50"
          showInteractive={false}
        />
      </ReactFlow>

      {/* Empty State */}
      {items.length === 0 && !isLoading && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center space-y-4 -mt-20">
            <div className="text-6xl">△</div>
            <div>
              <h2 className="text-lg font-semibold tracking-tight">Prism</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Ask anything. Get visual answers.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 justify-center max-w-md">
              {[
                "Compare React vs Vue vs Svelte",
                "Timeline of AI breakthroughs",
                "Plan my job search",
                "Write a debounce hook",
              ].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => useCanvasStore.getState().setPendingPrompt(suggestion)}
                  className="px-3 py-1.5 rounded-full bg-white/60 backdrop-blur-sm border border-border/50 text-xs text-muted-foreground hover:bg-white hover:text-foreground hover:border-border transition-all pointer-events-auto cursor-pointer shadow-sm"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Loading indicator */}
      {isLoading && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-xl border border-white/50 shadow-lg">
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-foreground/60 animate-bounce [animation-delay:0ms]" />
              <span className="w-1.5 h-1.5 rounded-full bg-foreground/60 animate-bounce [animation-delay:150ms]" />
              <span className="w-1.5 h-1.5 rounded-full bg-foreground/60 animate-bounce [animation-delay:300ms]" />
            </div>
            <span className="text-xs text-muted-foreground">Generating visual response...</span>
          </div>
        </div>
      )}
    </div>
  );
}
