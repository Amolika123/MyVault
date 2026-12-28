"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal as TerminalIcon, X, CornerDownLeft } from "lucide-react";

interface TerminalOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

interface OutputLine {
  type: "input" | "output" | "error" | "system";
  text: string;
}

export default function TerminalOverlay({ isOpen, onClose }: TerminalOverlayProps) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<OutputLine[]>([
    { type: "system", text: "My Vault Terminal [Version 3.6.0]" },
    { type: "system", text: "Type 'help' to list available system commands." },
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    // Add user input line
    const newHistory: OutputLine[] = [...history, { type: "input", text: `> ${cmd}` }];

    switch (cmd) {
      case "help":
        newHistory.push({
          type: "output",
          text: `AVAILABLE COMMANDS:
  about    - Scroll to About section & view bio
  skills   - Scroll to Skills & Knowledge Graph
  projects - Scroll to Projects grid
  demos    - Scroll to Live Demos preview
  resume   - Scroll to Resume section
  contact  - Scroll to Contact links
  hire     - Close terminal & scroll to Contact
  clear    - Clear console output history
  help     - Show command list`,
        });
        break;

      case "about":
        newHistory.push({ type: "output", text: "Navigating to #about..." });
        scrollToId("about");
        break;

      case "skills":
        newHistory.push({ type: "output", text: "Navigating to #skills..." });
        scrollToId("skills");
        break;

      case "projects":
        newHistory.push({ type: "output", text: "Navigating to #projects..." });
        scrollToId("projects");
        break;

      case "demos":
        newHistory.push({ type: "output", text: "Navigating to #live-demos..." });
        scrollToId("live-demos");
        break;

      case "resume":
        newHistory.push({ type: "output", text: "Navigating to #resume..." });
        scrollToId("resume");
        break;

      case "contact":
        newHistory.push({ type: "output", text: "Navigating to #contact..." });
        scrollToId("contact");
        break;

      case "hire":
        newHistory.push({ type: "output", text: "Thank you! Redirecting to contact..." });
        scrollToId("contact");
        setTimeout(() => onClose(), 600);
        break;

      case "clear":
        setHistory([]);
        setInput("");
        return;

      default:
        newHistory.push({
          type: "error",
          text: `ERROR: Command not recognized: '${cmd}'. Type 'help' for command list.`,
        });
        break;
    }

    setHistory(newHistory);
    setInput("");
  };

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 font-mono">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="w-full max-w-2xl bg-[#231F27] border border-[#B298E7]/40 rounded-2xl shadow-2xl overflow-hidden text-[#FFFFE3]"
        >
          {/* Header Bar */}
          <div className="bg-[#2E2A33] px-4 py-3 border-b border-[#6B6470]/30 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#8FAE8B]">
              <TerminalIcon className="w-4 h-4" />
              <span>MY_VAULT_CLI // INTERACTIVE_TERMINAL</span>
            </div>

            <button
              onClick={onClose}
              className="p-1 rounded hover:bg-white/10 text-[#A099A6] hover:text-[#FFFFE3] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Terminal Body */}
          <div className="p-4 h-80 overflow-y-auto space-y-2 text-xs font-mono">
            {history.map((line, i) => (
              <div
                key={i}
                className={
                  line.type === "input"
                    ? "text-[#C1BFFF] font-bold"
                    : line.type === "error"
                    ? "text-[#FFB5AB]"
                    : line.type === "system"
                    ? "text-[#8FAE8B]"
                    : "text-[#FFFFE3]/90 whitespace-pre-wrap"
                }
              >
                {line.text}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleCommand}
            className="border-t border-[#6B6470]/30 bg-[#1C1820] px-4 py-3 flex items-center gap-2"
          >
            <span className="text-[#8FAE8B] font-bold text-xs">$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="type command (e.g. 'help', 'hire')..."
              className="w-full bg-transparent text-xs font-mono text-[#FFFFE3] placeholder:text-[#807887] rounded px-1"
            />
            <button type="submit" aria-label="Submit command" className="text-[#8FAE8B] hover:text-[#C1BFFF]">
              <CornerDownLeft className="w-4 h-4" />
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
