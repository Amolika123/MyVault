"use client";

import { useState } from "react";
import BootSequence from "@/components/BootSequence";
import BackgroundParticles from "@/components/BackgroundParticles";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";
import TerminalOverlay from "@/components/TerminalOverlay";
import KeyboardShortcuts from "@/components/KeyboardShortcuts";

export default function V1Page() {
  const [terminalOpen, setTerminalOpen] = useState(false);

  return (
    <main className="vault-theme relative min-h-svh overflow-x-clip selection:bg-[#C1BFFF]/40 selection:text-[#2E2A33]">
      {/* 1. Boot sequence on first load (sessionStorage checked inside) */}
      <BootSequence />

      {/* 2. Low-opacity floating particle canvas background */}
      <BackgroundParticles />

      {/* 3. Global fixed top navbar */}
      <Navbar onToggleTerminal={() => setTerminalOpen(!terminalOpen)} />

      {/* 4. Single scroll content sections in exact specified order */}
      <div className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Resume />
        <Contact />
      </div>

      {/* 5. Terminal Overlay (Ctrl+`) */}
      <TerminalOverlay
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />

      {/* 6. Keyboard Shortcuts & Konami Code Listener */}
      <KeyboardShortcuts onToggleTerminal={() => setTerminalOpen(!terminalOpen)} />
    </main>
  );
}
