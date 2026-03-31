"use client";

import { useState } from "react";
import { Check } from "lucide-react";

interface ChecklistCardProps {
  data: {
    items: { text: string; checked: boolean }[];
  };
}

export function ChecklistCard({ data }: ChecklistCardProps) {
  const [items, setItems] = useState(data.items);

  const toggle = (index: number) => {
    setItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, checked: !item.checked } : item))
    );
  };

  return (
    <div className="space-y-1.5">
      {items.map((item, i) => (
        <button
          key={i}
          onClick={() => toggle(i)}
          className="flex items-start gap-3 w-full text-left group py-1"
        >
          <div
            className={`mt-0.5 flex-shrink-0 w-4.5 h-4.5 rounded border flex items-center justify-center transition-all ${
              item.checked
                ? "bg-foreground border-foreground"
                : "border-border group-hover:border-foreground/50"
            }`}
          >
            {item.checked && <Check className="w-3 h-3 text-background" />}
          </div>
          <span
            className={`text-sm leading-snug transition-all ${
              item.checked ? "line-through text-muted-foreground/50" : "text-foreground"
            }`}
          >
            {item.text}
          </span>
        </button>
      ))}
    </div>
  );
}
