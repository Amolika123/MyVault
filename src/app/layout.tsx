import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  style: ["italic", "normal"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://my-vault-portfolio.vercel.app";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d0a08",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Amolika Saha — AI & Machine Learning Portfolio",
  description:
    "Portfolio of Amolika Saha, B.E. AIML student. Featuring OreCast, NutrInspect, Agentic AI Pharmacy System, and RAG-based Fake News Detector.",
  keywords: [
    "Amolika Saha",
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "RAG",
    "OreCast",
    "NutrInspect",
    "Portfolio",
  ],
  authors: [{ name: "Amolika Saha", url: "https://github.com/Amolika123" }],
  creator: "Amolika Saha",
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Amolika Saha",
    title: "Amolika Saha — AI & Machine Learning Portfolio",
    description:
      "ML pipelines, deep learning, computer vision, and full-stack AI applications.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amolika Saha — AI & Machine Learning Portfolio",
    description:
      "ML pipelines, deep learning, computer vision, and full-stack AI applications.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} ${playfairDisplay.variable} scroll-smooth`}
    >
      <body className="bg-[#0d0a08] text-[#f4eee7] font-sans antialiased min-h-svh selection:bg-[#e06a26]/35 selection:text-[#f4eee7]">
        {children}
      </body>
    </html>
  );
}
