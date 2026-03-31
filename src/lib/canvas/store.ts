import { create } from "zustand";
import type { CanvasItem, DrillDown } from "@/types/canvas";
import type { Provider } from "@/lib/ai/providers";

interface CanvasStore {
  items: CanvasItem[];
  isLoading: boolean;
  apiKey: string;
  provider: Provider;
  showSetup: boolean;
  pendingPrompt: string;

  addItem: (item: CanvasItem) => void;
  removeItem: (id: string) => void;
  clearItems: () => void;
  setLoading: (loading: boolean) => void;
  setApiKey: (key: string) => void;
  setProvider: (provider: Provider) => void;
  setShowSetup: (show: boolean) => void;
  setPendingPrompt: (prompt: string) => void;
  addNote: (itemId: string, note: string) => void;
  removeNote: (itemId: string, noteIndex: number) => void;
  addDrillDown: (itemId: string, drillDown: DrillDown) => void;
  updateDrillDownAnswer: (itemId: string, drillDownId: string, answer: string) => void;
  forgetEverything: () => void;
}

export const useCanvasStore = create<CanvasStore>((set) => ({
  items: [],
  isLoading: false,
  apiKey: "",
  provider: "openai" as Provider,
  showSetup: false,
  pendingPrompt: "",

  addItem: (item) => set((state) => ({ items: [...state.items, item] })),
  removeItem: (id) => set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
  clearItems: () => set({ items: [] }),
  setLoading: (isLoading) => set({ isLoading }),
  setApiKey: (apiKey) => {
    if (typeof window !== "undefined") localStorage.setItem("prism_api_key", apiKey);
    set({ apiKey });
  },
  setProvider: (provider) => {
    if (typeof window !== "undefined") localStorage.setItem("prism_provider", provider);
    set({ provider });
  },
  setShowSetup: (showSetup) => set({ showSetup }),
  setPendingPrompt: (pendingPrompt) => set({ pendingPrompt }),
  addNote: (itemId, note) => set((state) => ({
    items: state.items.map((item) =>
      item.id === itemId ? { ...item, notes: [...(item.notes || []), note] } : item
    ),
  })),
  removeNote: (itemId, noteIndex) => set((state) => ({
    items: state.items.map((item) =>
      item.id === itemId
        ? { ...item, notes: (item.notes || []).filter((_, i) => i !== noteIndex) }
        : item
    ),
  })),
  addDrillDown: (itemId, drillDown) => set((state) => ({
    items: state.items.map((item) =>
      item.id === itemId
        ? { ...item, drillDowns: [...(item.drillDowns || []), drillDown] }
        : item
    ),
  })),
  updateDrillDownAnswer: (itemId, drillDownId, answer) => set((state) => ({
    items: state.items.map((item) =>
      item.id === itemId
        ? {
            ...item,
            drillDowns: (item.drillDowns || []).map((dd) =>
              dd.id === drillDownId ? { ...dd, answer } : dd
            ),
          }
        : item
    ),
  })),
  forgetEverything: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("prism_api_key");
      localStorage.removeItem("prism_provider");
    }
    set({ items: [], apiKey: "", provider: "openai", showSetup: false });
  },
}));

// Hydrate from localStorage on client
if (typeof window !== "undefined") {
  const key = localStorage.getItem("prism_api_key") || "";
  const prov = (localStorage.getItem("prism_provider") as Provider) || "openai";
  if (key) useCanvasStore.setState({ apiKey: key, provider: prov });
}
