"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, Eye, EyeOff } from "lucide-react";
import { useCanvasStore } from "@/lib/canvas/store";
import type { Provider } from "@/lib/ai/providers";

export function SetupModal() {
  const { showSetup, setShowSetup, setApiKey, setProvider, provider, apiKey } = useCanvasStore();
  const [key, setKey] = useState(apiKey);
  const [showKey, setShowKey] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<Provider>(provider);

  const handleSave = () => {
    setApiKey(key);
    setProvider(selectedProvider);
    setShowSetup(false);
  };

  return (
    <Dialog open={showSetup} onOpenChange={setShowSetup}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Setup
          </DialogTitle>
          <DialogDescription>
            Your API key is stored locally on your device. It never touches our servers.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 pt-2">
          {/* Provider Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Provider</label>
            <div className="flex gap-2">
              {(["openai", "anthropic"] as Provider[]).map((p) => (
                <button
                  key={p}
                  onClick={() => setSelectedProvider(p)}
                  className={`flex-1 py-2.5 px-3 rounded-lg border text-sm font-medium transition-all ${
                    selectedProvider === p
                      ? "border-foreground bg-foreground text-background"
                      : "border-border hover:border-foreground/30"
                  }`}
                >
                  {p === "openai" ? "OpenAI" : "Anthropic"}
                </button>
              ))}
            </div>
          </div>

          {/* API Key */}
          <div className="space-y-2">
            <label className="text-sm font-medium">API Key</label>
            <div className="relative">
              <Input
                type={showKey ? "text" : "password"}
                value={key}
                onChange={(e) => setKey(e.target.value)}
                placeholder={selectedProvider === "openai" ? "sk-..." : "sk-ant-..."}
                className="pr-10"
              />
              <button
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Privacy Notice */}
          <div className="flex items-start gap-2 p-3 rounded-lg bg-muted/50">
            <Badge variant="outline" className="mt-0.5 text-xs">Local Only</Badge>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Your key is stored in your browser&apos;s localStorage. API calls go directly from your browser to {selectedProvider === "openai" ? "OpenAI" : "Anthropic"}. No intermediary server.
            </p>
          </div>

          <Button onClick={handleSave} disabled={!key.trim()} className="w-full">
            Save & Start
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
