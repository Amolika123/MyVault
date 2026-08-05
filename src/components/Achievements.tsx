"use client";

import { motion } from "framer-motion";
import { Award, Trophy, Sparkles, CheckCircle2 } from "lucide-react";

export default function Achievements() {
  const achievements = [
    {
      title: "Deloitte Australia Data Analytics Job Simulation",
      issuer: "Deloitte / Forage",
      date: "2025",
      badge: "Certificate",
      accent: "bg-[#8FAE8B]/20 text-[#2E2A33] border-[#8FAE8B]/40",
      description:
        "Completed practical data analytics tasks including telemetry data visualization, business insights extraction, and predictive client modeling.",
      icon: Award,
    },
    {
      title: "Hackathon Kurukshetra 2025",
      issuer: "MIT ACSC Pune",
      date: "2025",
      badge: "24hr Hackathon",
      accent: "bg-[#FFB5AB]/20 text-[#2E2A33] border-[#FFB5AB]/40",
      description:
        "Engineered an offline-first RAG tool within a 24-hour sprint alongside peer developers at MIT ACSC Pune.",
      icon: Trophy,
    },
    {
      title: "OpenAI Academy x NxtWave Regional Buildathon",
      issuer: "OpenAI & NxtWave",
      date: "2025",
      badge: "Regional Buildathon",
      accent: "bg-[#B298E7]/20 text-[#2E2A33] border-[#B298E7]/40",
      description:
        "Recognized participant in Maharashtra regional competition constructing multimodal Generative AI applications and custom agent APIs.",
      icon: Sparkles,
    },
    {
      title: "Gen AI Workshop Completion",
      issuer: "Industry Workshop Series",
      date: "2024",
      badge: "Certification",
      accent: "bg-[#C1BFFF]/20 text-[#2E2A33] border-[#C1BFFF]/40",
      description:
        "Hands-on intensive training covering transformer architectures, prompt engineering, vector databases, and fine-tuning techniques.",
      icon: CheckCircle2,
    },
  ];

  return (
    <section id="achievements" className="py-20 md:py-28 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Section Header */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#FFB5AB]" />
            <span className="font-mono text-xs text-[#6B6470] uppercase tracking-wider">
              04 // Recognitions & Certifications
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#2E2A33]">
            Honors, hackathons & credentials.
          </h2>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card glass-card-hover rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-full border ${item.accent}`}
                    >
                      {item.badge}
                    </span>
                    <span className="text-xs font-mono text-[#A099A6]">
                      {item.date}
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-white/80 border border-[#2E2A33]/10 shrink-0">
                      <Icon className="w-5 h-5 text-[#2E2A33]" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-lg text-[#2E2A33] leading-snug">
                        {item.title}
                      </h3>
                      <span className="text-xs font-mono text-[#6B6470]">
                        {item.issuer}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-[#6B6470] leading-relaxed pt-2">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
