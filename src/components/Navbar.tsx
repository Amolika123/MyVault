"use client";

import { useState } from "react";
import { Volume2, Terminal as TerminalIcon, Menu, X } from "lucide-react";

interface NavbarProps {
  onToggleTerminal: () => void;
}

export default function Navbar({ onToggleTerminal }: NavbarProps) {
  const [speaking, setSpeaking] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleVoiceWelcome = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel(); // Reset previous speech
      const utterance = new SpeechSynthesisUtterance("Hello. Welcome to My Vault.");
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      
      setSpeaking(true);
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);

      window.speechSynthesis.speak(utterance);
    }
  };

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Live Demos", href: "#live-demos" },
    { label: "Lithos Hero", href: "/lithos" },
    { label: "Achievements", href: "#achievements" },
    { label: "Resume", href: "#resume" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#FFFFE3]/85 backdrop-blur-md border-b border-[#2E2A33]/[0.08] transition-all duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#"
          className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-[#8FAE8B] rounded-lg px-2 py-1"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8FAE8B] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#8FAE8B]"></span>
          </span>
          <span className="font-heading font-bold text-lg text-[#2E2A33] tracking-tight group-hover:text-[#6B6470] transition-colors">
            My Vault
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 bg-white/40 border border-[#2E2A33]/[0.06] rounded-full px-4 py-1.5 backdrop-blur-sm">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-medium text-[#6B6470] hover:text-[#2E2A33] hover:bg-[#C1BFFF]/20 px-3 py-1.5 rounded-full transition-all duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA & Action Icons */}
        <div className="flex items-center gap-2">
          {/* Welcome Voice Synth Button */}
          <button
            onClick={handleVoiceWelcome}
            title="Play Welcome Audio"
            aria-label="Play welcome voice audio"
            className={`p-2 rounded-full border border-[#2E2A33]/[0.08] bg-white/60 text-[#2E2A33] hover:bg-[#FFB5AB]/30 hover:scale-105 transition-all duration-200 ${
              speaking ? "ring-2 ring-[#FFB5AB] bg-[#FFB5AB]/40 animate-pulse" : ""
            }`}
          >
            <Volume2 className="w-4 h-4 text-[#2E2A33]" />
          </button>

          {/* Terminal Toggle Button */}
          <button
            onClick={onToggleTerminal}
            title="Open Interactive Terminal (Ctrl+`)"
            aria-label="Open terminal overlay"
            className="p-2 rounded-full border border-[#2E2A33]/[0.08] bg-white/60 text-[#2E2A33] hover:bg-[#B298E7]/30 hover:scale-105 transition-all duration-200 font-mono text-xs hidden sm:flex items-center gap-1.5 px-3"
          >
            <TerminalIcon className="w-3.5 h-3.5 text-[#2E2A33]" />
            <span className="text-[11px] font-mono text-[#6B6470]">Ctrl+`</span>
          </button>

          {/* Contact Button CTA */}
          <a
            href="#contact"
            className="text-xs font-semibold px-4 py-2 rounded-full bg-[#C1BFFF] text-[#2E2A33] border border-[#2E2A33]/10 hover:bg-[#B298E7] hover:shadow-md transition-all duration-200"
          >
            Contact
          </a>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 rounded-lg text-[#2E2A33] hover:bg-black/5"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FFFFE3]/95 border-b border-[#2E2A33]/10 px-4 py-3 space-y-2 backdrop-blur-md">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-[#2E2A33] hover:bg-[#C1BFFF]/20 px-3 py-2 rounded-lg"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onToggleTerminal();
            }}
            className="w-full flex items-center justify-between text-sm font-mono text-[#2E2A33] bg-white/60 border border-[#2E2A33]/10 px-3 py-2 rounded-lg"
          >
            <span className="flex items-center gap-2">
              <TerminalIcon className="w-4 h-4" /> Open Terminal
            </span>
            <span className="text-xs text-[#A099A6]">Ctrl+`</span>
          </button>
        </div>
      )}
    </header>
  );
}
