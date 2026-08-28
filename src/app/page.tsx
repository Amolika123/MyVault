import LithosHero from "@/components/LithosHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Vault — Amolika Saha | AI Systems Engineer",
  description:
    "Personal portfolio of Amolika Saha, B.E. AIML student. Featuring interactive cursor spotlight reveal, RAG-based fake news detector, agentic pharmacy system, NutrInspect, and live AI project demos.",
};

export default function Home() {
  return <LithosHero />;
}

