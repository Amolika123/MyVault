"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, CheckCircle2 } from "lucide-react";

export default function BootSequence() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Check if user has already seen the boot sequence in this session
    const booted = sessionStorage.getItem("my_vault_booted");
    if (booted === "true") {
      return;
    }

    const showTimer = setTimeout(() => setVisible(true), 0);

    const initialLogs = [
      "Initializing AI systems...",
      "Loading RAG vector pipelines & model embeddings...",
      "Mounting agentic core modules...",
      "Establishing neural vault state...",
    ];

    let currentLogIndex = 0;

    const logInterval = setInterval(() => {
      if (currentLogIndex < initialLogs.length) {
        setLogs((prev) => [...prev, initialLogs[currentLogIndex]]);
        currentLogIndex++;
      } else {
        clearInterval(logInterval);
      }
    }, 350);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setDone(true);
          setTimeout(() => {
            sessionStorage.setItem("my_vault_booted", "true");
            setVisible(false);
          }, 800);
          return 100;
        }
        return prev + Math.floor(Math.random() * 12 + 8);
      });
    }, 120);

    return () => {
      clearTimeout(showTimer);
      clearInterval(logInterval);
      clearInterval(progressInterval);
    };
  }, []);

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E2A33] text-[#FFFFE3] p-4 font-mono"
      >
        <div className="w-full max-w-xl bg-[#231F27] border border-[#8FAE8B]/30 rounded-2xl p-6 shadow-2xl space-y-5">
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-[#6B6470]/30 text-xs text-[#A099A6]">
            <div className="flex items-center gap-2 text-[#8FAE8B]">
              <Terminal className="w-4 h-4" />
              <span>MY_VAULT_BOOT_v3.6</span>
            </div>
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#FFB5AB]/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#B298E7]/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#8FAE8B]/60" />
            </div>
          </div>

          {/* Console logs */}
          <div className="space-y-2 text-sm min-h-[140px]">
            {logs.map((log, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-2 text-[#C1BFFF]"
              >
                <span className="text-[#8FAE8B]">&gt;</span>
                <span>{log}</span>
              </motion.div>
            ))}
            {done && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-2 text-[#8FAE8B] font-semibold pt-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Welcome, visitor. Loading portfolio interface...</span>
              </motion.div>
            )}
          </div>

          {/* Progress bar */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs text-[#A099A6]">
              <span>BOOT_SEQUENCE_PROGRESS</span>
              <span className="text-[#8FAE8B] font-bold">{Math.min(progress, 100)}%</span>
            </div>
            <div className="w-full h-2.5 bg-[#2E2A33] rounded-full overflow-hidden border border-[#6B6470]/30 p-0.5">
              <motion.div
                className="h-full w-full eased-gradient-bar-vault rounded-full origin-left"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: Math.min(progress, 100) / 100 }}
                transition={{ ease: "easeOut", duration: 0.1 }}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
