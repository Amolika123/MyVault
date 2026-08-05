"use client";

import { motion, Variants } from "framer-motion";
import { ArrowDownRight, Sparkles, Play, Code2 } from "lucide-react";

export default function Hero() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  const stats = [
    { label: "CGPA", value: "9.10", note: "AISSMS COE Pune" },
    { label: "Shipped Projects", value: "5+", note: "RAG & Agentic AI" },
    { label: "Model Accuracy", value: "85%", note: "Fake News RAG pipeline" },
    { label: "Hackathons & Events", value: "4", note: "OpenAI, Kurukshetra, Deloitte" },
  ];

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Eyebrow Pill */}
          <motion.div variants={itemVariants} className="flex">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-white/70 border border-[#8FAE8B]/40 text-[#2E2A33] shadow-sm backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#8FAE8B] animate-pulse" />
              Available for AI/ML internships
            </span>
          </motion.div>

          {/* Heading */}
          <motion.div variants={itemVariants} className="space-y-3">
            <h1 className="font-heading font-extrabold text-4xl sm:text-6xl md:text-7xl text-[#2E2A33] tracking-tight leading-[1.1]">
              Hello. I'm <span className="text-[#2E2A33]">Amolika Saha</span>.
            </h1>
            <p className="font-heading text-2xl sm:text-4xl md:text-5xl font-semibold bg-gradient-to-r from-[#2E2A33] via-[#6B6470] to-[#8FAE8B] bg-clip-text text-transparent">
              AI systems engineer in the making.
            </p>
          </motion.div>

          {/* Context Subtext */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-[#6B6470] max-w-2xl leading-relaxed font-sans"
          >
            Third-year B.E. AIML student building intelligent software—from a{" "}
            <span className="font-medium text-[#2E2A33] bg-[#8FAE8B]/20 px-1.5 py-0.5 rounded">
              RAG-based fake news detector
            </span>{" "}
            with 85% model accuracy to an{" "}
            <span className="font-medium text-[#2E2A33] bg-[#B298E7]/20 px-1.5 py-0.5 rounded">
              agentic pharmacy system
            </span>{" "}
            with safety validation pipelines.
          </motion.p>

          {/* Action CTAs */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#C1BFFF] hover:bg-[#B298E7] text-[#2E2A33] font-semibold text-sm shadow-sm transition-all duration-200 hover:scale-[1.02] border border-[#2E2A33]/10"
            >
              <Code2 className="w-4 h-4" />
              Explore projects
              <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
            </a>

            <a
              href="#live-demos"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/70 hover:bg-white text-[#2E2A33] font-semibold text-sm border border-[#2E2A33]/10 shadow-sm backdrop-blur-md transition-all duration-200 hover:border-[#FFB5AB]"
            >
              <Play className="w-3.5 h-3.5 fill-[#2E2A33]" />
              Try live demos
            </a>
          </motion.div>

          {/* Stat Row Grid */}
          <motion.div
            variants={itemVariants}
            className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {stats.map((stat, i) => (
              <div
                key={i}
                className="glass-card glass-card-hover rounded-2xl p-4 sm:p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-[11px] text-[#A099A6] uppercase tracking-wider block">
                    {stat.label}
                  </span>
                  <span className="font-heading font-bold text-2xl sm:text-3xl text-[#2E2A33] mt-1 block">
                    {stat.value}
                  </span>
                </div>
                <span className="text-xs text-[#6B6470] mt-2 font-sans border-t border-[#2E2A33]/[0.05] pt-2">
                  {stat.note}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
