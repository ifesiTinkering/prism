"use client";

import { Canvas } from "@/components/canvas/Canvas";
import { CommandBar } from "@/components/command-bar/CommandBar";
import { SetupModal } from "@/components/privacy/SetupModal";
import { PrivacyBadge } from "@/components/privacy/PrivacyBadge";

export default function Home() {
  return (
    <main className="h-screen w-screen overflow-hidden bg-background">
      <Canvas />
      <CommandBar />
      <SetupModal />
      <PrivacyBadge />
    </main>
  );
}
