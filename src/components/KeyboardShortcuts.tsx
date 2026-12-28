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

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

function triggerKonamiFlourish() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.body.classList.add("konami-active");

  if (!prefersReduced) {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#8FAE8B", "#FFB5AB", "#B298E7", "#C1BFFF"],
    });
  }

  setTimeout(() => {
    document.body.classList.remove("konami-active");
  }, 800);
}

export default function KeyboardShortcuts({ onToggleTerminal }: KeyboardShortcutsProps) {
  const konamiIndexRef = useRef(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "`") {
        e.preventDefault();
        onToggleTerminal();
        return;
      }

      const activeEl = document.activeElement;
      const isInput =
        activeEl &&
        (activeEl.tagName === "INPUT" ||
          activeEl.tagName === "TEXTAREA" ||
          activeEl.tagName === "SELECT" ||
          (activeEl as HTMLElement).isContentEditable);

      if (isInput) return;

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

      if (!e.ctrlKey && !e.metaKey && !e.altKey) {
        switch (e.key.toUpperCase()) {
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

  return null;
}
