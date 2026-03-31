"use client";

import SyntaxHighlighter from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";
import { Copy, Check } from "lucide-react";
import { useState } from "react";

interface CodeBlockCardProps {
  data: {
    language: string;
    code: string;
  };
}

export function CodeBlockCard({ data }: CodeBlockCardProps) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(data.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group">
      <div className="flex items-center justify-between px-3 py-1.5 bg-[#282c34] rounded-t-lg border-b border-white/10">
        <span className="text-xs font-mono text-white/50">{data.language}</span>
        <button
          onClick={copy}
          className="text-white/40 hover:text-white/80 transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
        </button>
      </div>
      <SyntaxHighlighter
        language={data.language}
        style={atomOneDark}
        customStyle={{
          margin: 0,
          padding: "12px",
          fontSize: "13px",
          borderRadius: "0 0 8px 8px",
          background: "#282c34",
        }}
      >
        {data.code}
      </SyntaxHighlighter>
    </div>
  );
}
