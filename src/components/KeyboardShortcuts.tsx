"use client";

import { useEffect, useRef } from "react";
import confetti from "canvas-confetti";

interface KeyboardShortcutsProps {
  onToggleTerminal: () => void;
}

const KONAMI_CODE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export default function KeyboardShortcuts({ onToggleTerminal }: KeyboardShortcutsProps) {
  const konamiIndexRef = useRef(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // 1. Check for Ctrl + ` (Backtick) for Terminal mode
      if ((e.ctrlKey || e.metaKey) && e.key === "`") {
        e.preventDefault();
        onToggleTerminal();
        return;
      }

      // Ignore shortcuts if focused in form fields
      const activeEl = document.activeElement;
      const isInput =
        activeEl &&
        (activeEl.tagName === "INPUT" ||
          activeEl.tagName === "TEXTAREA" ||
          activeEl.tagName === "SELECT" ||
          (activeEl as HTMLElement).isContentEditable);

      if (isInput) return;

      // 2. Check Konami Code sequence
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const expectedKey = KONAMI_CODE[konamiIndexRef.current];

      if (key === expectedKey.toLowerCase()) {
        konamiIndexRef.current++;
        if (konamiIndexRef.current === KONAMI_CODE.length) {
          triggerKonamiFlourish();
          konamiIndexRef.current = 0;
        }
      } else {
        konamiIndexRef.current = 0;
      }

      // 3. Navigation shortcuts (P, R, A, H, L)
      if (!e.ctrlKey && !e.metaKey && !e.altKey) {
        const uppercaseKey = e.key.toUpperCase();
        switch (uppercaseKey) {
          case "H":
            scrollToId("hero");
            break;
          case "A":
            scrollToId("about");
            break;
          case "S":
            scrollToId("skills");
            break;
          case "P":
            scrollToId("projects");
            break;
          case "L":
            scrollToId("live-demos");
            break;
          case "R":
            scrollToId("resume");
            break;
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onToggleTerminal]);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const triggerKonamiFlourish = () => {
    // Add visual flourish CSS class to body for ~1.5s
    document.body.classList.add("konami-active");
    
    // Confetti burst with pastel brand colors
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#8FAE8B", "#FFB5AB", "#B298E7", "#C1BFFF"],
    });

    setTimeout(() => {
      document.body.classList.remove("konami-active");
    }, 1500);
  };

  return null;
}
