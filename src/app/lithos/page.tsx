import LithosHero from "@/components/LithosHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lithos — Layers hold tales of time",
  description: "Interactive geology brand hero section featuring cursor spotlight layer reveal.",
};

export default function LithosPage() {
  return <LithosHero />;
}
