"use client";

import { motion } from "framer-motion";
import { Target, Compass, Eye, Cpu, Calendar } from "lucide-react";

export default function About() {
  const cards = [
    {
      title: "Mission",
      accent: "bg-[#8FAE8B]/20 text-[#2E2A33] border-[#8FAE8B]/40",
      icon: Target,
      desc: "Architecting reliable, privacy-aware AI systems that transform complex data into actionable domain solutions.",
    },
    {
      title: "Current Focus",
      accent: "bg-[#FFB5AB]/20 text-[#2E2A33] border-[#FFB5AB]/40",
      icon: Compass,
      desc: "Deepening expertise in Retrieval-Augmented Generation (RAG), vector similarity search, and agentic workflows with FastAPI and LangChain.",
    },
    {
      title: "Long-term Vision",
      accent: "bg-[#B298E7]/20 text-[#2E2A33] border-[#B298E7]/40",
      icon: Eye,
      desc: "Designing scalable multi-agent systems and safety-first autonomous frameworks for critical medical and information systems.",
    },
    {
      title: "Engineering Philosophy",
      accent: "bg-[#C1BFFF]/20 text-[#2E2A33] border-[#C1BFFF]/40",
      icon: Cpu,
      desc: "Building clean, measurable software with offline capabilities, strict validation pipelines, and thoughtful UI polish.",
    },
  ];

  const timeline = [
    {
      year: "2024",
      title: "B.E. AIML Foundation",
      institution: "AISSMS College of Engineering, Pune",
      desc: "Commenced B.E. in Artificial Intelligence & Machine Learning. Built core fundamentals in Data Structures, Python, C++, and Linear Algebra.",
      accent: "#8FAE8B",
    },
    {
      year: "2025",
      title: "First Applied ML Projects",
      institution: "NutrInspect & Offline RAG",
      desc: "Developed NutrInspect for nutrition vision analysis using Gemini API, and engineered an offline 85% accurate RAG Fake News Detector with Llama 3.2 & ChromaDB.",
      accent: "#FFB5AB",
    },
    {
      year: "2026",
      title: "Agentic Pharmacy System",
      institution: "FastAPI + OCR + LLM Pipeline",
      desc: "Created an end-to-end agentic medicine ordering platform incorporating computer vision prescription validation and conversational safety checks.",
      accent: "#B298E7",
    },
    {
      year: "Next",
      title: "Multi-Agent Systems & Higher Studies",
      institution: "Research & GATE Focus",
      desc: "Exploring autonomous agent coordination, distributed RAG architectures, and preparing for competitive AI engineering opportunities & GATE.",
      accent: "#C1BFFF",
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Section Header */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#8FAE8B]" />
            <span className="font-mono text-xs text-[#6B6470] uppercase tracking-wider">
              01 // About Me
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#2E2A33]">
            Grounded engineering with a focus on real-world impact.
          </h2>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading font-bold text-lg text-[#2E2A33]">
                    {card.title}
                  </span>
                  <div className={`p-2.5 rounded-xl border ${card.accent}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-sm text-[#6B6470] leading-relaxed font-sans">
                  {card.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Vertical Timeline */}
        <div className="space-y-8 pt-6">
          <div className="space-y-1">
            <h3 className="font-heading text-2xl font-bold text-[#2E2A33]">
              Academic & Project Timeline
            </h3>
            <p className="text-sm text-[#6B6470]">
              Key milestones across my B.E. AIML journey at AISSMS College of Engineering.
            </p>
          </div>

          <div className="relative border-l-2 border-[#2E2A33]/10 ml-3 sm:ml-6 space-y-8 pl-6 sm:pl-8">
            {timeline.map((item, idx) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative group"
              >
                {/* Timeline Dot */}
                <span
                  className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full border-2 border-[#FFFFE3] shadow-sm transition-transform group-hover:scale-125"
                  style={{ backgroundColor: item.accent }}
                />

                <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full border border-black/5"
                      style={{ backgroundColor: `${item.accent}33`, color: "#2E2A33" }}
                    >
                      {item.year}
                    </span>
                    <span className="text-xs text-[#A099A6] font-mono">
                      {item.institution}
                    </span>
                  </div>
                  <h4 className="font-heading font-bold text-lg text-[#2E2A33]">
                    {item.title}
                  </h4>
                  <p className="text-sm text-[#6B6470] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
