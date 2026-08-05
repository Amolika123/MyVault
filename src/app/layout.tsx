import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "My Vault — Amolika Saha | AI Systems Engineer",
  description: "Personal portfolio of Amolika Saha, B.E. AIML student. Featuring RAG-based fake news detector, agentic pharmacy system, NutrInspect, and interactive AI project demos.",
  keywords: ["Amolika Saha", "AI Systems Engineer", "Machine Learning", "RAG", "Agentic AI", "Portfolio", "My Vault"],
  authors: [{ name: "Amolika Saha" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="bg-[#FFFFE3] text-[#2E2A33] font-sans antialiased min-h-screen selection:bg-[#C1BFFF]/40 selection:text-[#2E2A33]">
        {children}
      </body>
    </html>
  );
}

