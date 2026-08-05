"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  ShieldCheck,
  Pill,
  Utensils,
  FolderKanban,
  CheckCircle2,
  AlertCircle,
  Play,
  Sparkles,
  Upload,
  Send,
  PlusCircle,
} from "lucide-react";

function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
    </svg>
  );
}


export default function Projects() {
  // Live Demo states
  const [newsInput, setNewsInput] = useState(
    "Researchers at MIT have developed a new solar cell technology that converts ambient indoor light into electrical energy with 34% efficiency."
  );
  const [newsResult, setNewsResult] = useState<string | null>(null);

  const [pharmacySelected, setPharmacySelected] = useState(false);
  const [pharmacyResult, setPharmacyResult] = useState<string | null>(null);

  const [foodSelected, setFoodSelected] = useState(false);
  const [foodResult, setFoodResult] = useState<string | null>(null);

  const [trackerName, setTrackerName] = useState("Agentic System Benchmark");
  const [trackerResult, setTrackerResult] = useState<string | null>(null);

  const projects = [
    {
      title: "RAG Fake News Detector",
      initials: "FN",
      status: "Live on GitHub",
      statusColor: "bg-[#8FAE8B]/30 text-[#2E2A33] border-[#8FAE8B]/50",
      icon: ShieldCheck,
      description:
        "Privacy-preserving, fully offline Retrieval-Augmented Generation detector for evaluating article credibility with vector similarity scoring.",
      metrics: "85% Accuracy on 2,000 articles",
      tech: ["LangChain", "Ollama (Llama 3.2)", "ChromaDB", "mxbai-embed-large", "Python"],
      github: "https://github.com/Amolika123/Rag_Based_Fake_News_Detector",
      accent: "from-[#8FAE8B]/30 to-[#8FAE8B]/10",
    },
    {
      title: "Agentic Pharmacy System",
      initials: "AP",
      status: "Live on GitHub",
      statusColor: "bg-[#8FAE8B]/30 text-[#2E2A33] border-[#8FAE8B]/50",
      icon: Pill,
      description:
        "Multi-agent healthcare assistant integrating OCR image parsing, dosage checks, and conversational medicine ordering with automated backend safety rules.",
      metrics: "FastAPI + Vision OCR Pipeline",
      tech: ["FastAPI", "React", "Groq Vision", "LLM APIs", "Tailwind CSS"],
      github: "https://github.com/Amolika123/Agentic-AI-Pharmacy-System",
      accent: "from-[#B298E7]/30 to-[#B298E7]/10",
    },
    {
      title: "NutrInspect",
      initials: "NI",
      status: "Live on GitHub",
      statusColor: "bg-[#8FAE8B]/30 text-[#2E2A33] border-[#8FAE8B]/50",
      icon: Utensils,
      description:
        "AI-driven dietary analyzer providing breakdown of calories, macronutrients, and healthier alternatives from food photographs across 10+ categories.",
      metrics: "Gemini Vision Multimodal API",
      tech: ["Next.js", "TypeScript", "Gemini API", "Tailwind CSS", "Framer Motion"],
      github: "https://github.com/Amolika123/NutrInspect",
      accent: "from-[#FFB5AB]/30 to-[#FFB5AB]/10",
    },
    {
      title: "Student Project Tracker",
      initials: "PT",
      status: "In progress",
      statusColor: "bg-[#C1BFFF]/30 text-[#2E2A33] border-[#C1BFFF]/50",
      icon: FolderKanban,
      description:
        "Fullstack management dashboard for academic teams to log project milestones, manage team assignments, and query real-time project metrics.",
      metrics: "CRUD Architecture",
      tech: ["Flask", "MySQL", "Python", "HTML5", "CSS3"],
      github: "https://github.com/Amolika123/student_project_tracker",
      accent: "from-[#C1BFFF]/30 to-[#C1BFFF]/10",
    },
  ];

  return (
    <section id="projects" className="py-20 md:py-28 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-20">
        {/* Section Header */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#8FAE8B]" />
            <span className="font-mono text-xs text-[#6B6470] uppercase tracking-wider">
              03 // Featured Engineering Projects
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#2E2A33]">
            Shipped systems & intelligent tools.
          </h2>
          <p className="text-sm text-[#6B6470] max-w-xl">
            Practical AI implementations prioritizing accuracy, offline capability, safety, and human-centric design.
          </p>
        </div>

        {/* 4 Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((proj, idx) => {
            const Icon = proj.icon;
            return (
              <motion.div
                key={proj.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card glass-card-hover rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-6 relative overflow-hidden group"
              >
                {/* Top Subtle Gradient */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${proj.accent}`}
                />

                <div className="space-y-4">
                  {/* Badge & Status Pill */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-white/80 border border-[#2E2A33]/10 flex items-center justify-center font-mono font-bold text-sm text-[#2E2A33] shadow-sm">
                        {proj.initials}
                      </div>
                      <h3 className="font-heading font-bold text-xl text-[#2E2A33]">
                        {proj.title}
                      </h3>
                    </div>

                    <span
                      className={`text-[11px] font-mono font-medium px-2.5 py-1 rounded-full border ${proj.statusColor}`}
                    >
                      {proj.status}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-[#6B6470] leading-relaxed font-sans">
                    {proj.description}
                  </p>

                  {/* Metric Badge */}
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#2E2A33] bg-white/70 border border-[#2E2A33]/10 px-3 py-1 rounded-lg">
                    <Sparkles className="w-3.5 h-3.5 text-[#8FAE8B]" />
                    <span>{proj.metrics}</span>
                  </div>
                </div>

                <div className="space-y-4 border-t border-[#2E2A33]/[0.06] pt-4">
                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#B298E7]/15 text-[#2E2A33] border border-[#B298E7]/30"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center justify-between pt-1">
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#2E2A33] hover:text-[#6B6470] transition-colors"
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>View Repository</span>
                    </a>

                    <a
                      href="#live-demos"
                      className="inline-flex items-center gap-1 text-xs font-mono text-[#6B6470] hover:text-[#2E2A33] group-hover:translate-x-0.5 transition-all"
                    >
                      <span>Try Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* NESTED LIVE DEMOS BLOCK (id="live-demos") */}
        <div id="live-demos" className="pt-10 space-y-8 border-t border-[#2E2A33]/10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FFB5AB] animate-pulse" />
              <span className="font-mono text-xs text-[#6B6470] uppercase tracking-wider">
                Interactive Previews
              </span>
            </div>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#2E2A33]">
              Live Demos & Output Previews
            </h3>
            <p className="text-sm text-[#6B6470]">
              Scripted functional previews showcasing model behavior, OCR extraction, and interactive payloads.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Demo 1: Fake News Detector */}
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#2E2A33]/[0.06]">
                <span className="font-heading font-bold text-base text-[#2E2A33] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#8FAE8B]" />
                  RAG Fake News Detector Demo
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#8FAE8B]/20 text-[#2E2A33]">
                  Llama 3.2 + RAG
                </span>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-[#6B6470]">Input Article Text:</label>
                <textarea
                  value={newsInput}
                  onChange={(e) => setNewsInput(e.target.value)}
                  rows={3}
                  className="w-full text-xs font-mono p-3 rounded-xl bg-white/80 border border-[#2E2A33]/10 focus:outline-none focus:ring-2 focus:ring-[#8FAE8B]"
                />
              </div>

              <button
                onClick={() =>
                  setNewsResult("Likely REAL — 85% model confidence (Vector Similarity: 0.892)")
                }
                className="w-full py-2 px-4 rounded-xl bg-[#8FAE8B] hover:bg-[#8FAE8B]/90 text-[#2E2A33] font-semibold text-xs flex items-center justify-center gap-2 transition-all"
              >
                <Play className="w-3.5 h-3.5 fill-[#2E2A33]" />
                Analyze Article Credibility
              </button>

              {newsResult && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 rounded-xl bg-[#8FAE8B]/20 border border-[#8FAE8B]/40 text-xs font-mono text-[#2E2A33] flex items-start gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#8FAE8B] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">{newsResult}</span>
                    <span className="text-[11px] text-[#6B6470] mt-0.5 block">
                      Cross-referenced against 2,000 verified news vectors in ChromaDB.
                    </span>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Demo 2: Agentic Pharmacy System */}
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#2E2A33]/[0.06]">
                <span className="font-heading font-bold text-base text-[#2E2A33] flex items-center gap-2">
                  <Pill className="w-4 h-4 text-[#B298E7]" />
                  Agentic Pharmacy Prescription Demo
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#B298E7]/20 text-[#2E2A33]">
                  Vision OCR + Validation
                </span>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono text-[#6B6470] block">Upload Prescription Sample:</span>
                <div
                  onClick={() => setPharmacySelected(true)}
                  className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-all ${
                    pharmacySelected
                      ? "border-[#B298E7] bg-[#B298E7]/10"
                      : "border-[#2E2A33]/15 hover:bg-white/60"
                  }`}
                >
                  <Upload className="w-5 h-5 mx-auto text-[#B298E7] mb-1" />
                  <span className="text-xs font-mono text-[#2E2A33] font-medium block">
                    {pharmacySelected ? "prescription_amoxicillin.jpg selected" : "Click to load prescription.jpg preview"}
                  </span>
                </div>
              </div>

              <button
                onClick={() => {
                  setPharmacySelected(true);
                  setPharmacyResult("Amoxicillin 500mg added to cart — 2x daily, 7 days (Safety Check Passed)");
                }}
                className="w-full py-2 px-4 rounded-xl bg-[#B298E7] hover:bg-[#B298E7]/90 text-[#2E2A33] font-semibold text-xs flex items-center justify-center gap-2 transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                Process Prescription OCR & Safety Check
              </button>

              {pharmacyResult && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 rounded-xl bg-[#B298E7]/20 border border-[#B298E7]/40 text-xs font-mono text-[#2E2A33] flex items-start gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#B298E7] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">{pharmacyResult}</span>
                    <span className="text-[11px] text-[#6B6470] mt-0.5 block">
                      Validated doctor credentials, dosage restrictions, and expiry dates.
                    </span>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Demo 3: NutrInspect */}
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#2E2A33]/[0.06]">
                <span className="font-heading font-bold text-base text-[#2E2A33] flex items-center gap-2">
                  <Utensils className="w-4 h-4 text-[#FFB5AB]" />
                  NutrInspect Meal Inspector Demo
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#FFB5AB]/20 text-[#2E2A33]">
                  Gemini Vision API
                </span>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono text-[#6B6470] block">Upload Meal Photo:</span>
                <div
                  onClick={() => setFoodSelected(true)}
                  className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-all ${
                    foodSelected
                      ? "border-[#FFB5AB] bg-[#FFB5AB]/10"
                      : "border-[#2E2A33]/15 hover:bg-white/60"
                  }`}
                >
                  <Upload className="w-5 h-5 mx-auto text-[#FFB5AB] mb-1" />
                  <span className="text-xs font-mono text-[#2E2A33] font-medium block">
                    {foodSelected ? "grilled_chicken_plate.jpg loaded" : "Click to select plate.jpg preview"}
                  </span>
                </div>
              </div>

              <button
                onClick={() => {
                  setFoodSelected(true);
                  setFoodResult("Grilled chicken, rice, salad — ~520 kcal (High Protein, Recommended)");
                }}
                className="w-full py-2 px-4 rounded-xl bg-[#FFB5AB] hover:bg-[#FFB5AB]/90 text-[#2E2A33] font-semibold text-xs flex items-center justify-center gap-2 transition-all"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Analyze Meal Nutrition & Health Score
              </button>

              {foodResult && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 rounded-xl bg-[#FFB5AB]/20 border border-[#FFB5AB]/40 text-xs font-mono text-[#2E2A33] flex items-start gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#FFB5AB] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">{foodResult}</span>
                    <span className="text-[11px] text-[#6B6470] mt-0.5 block">
                      Macro breakdown: 42g Protein, 55g Carbs, 14g Fat.
                    </span>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Demo 4: Student Project Tracker */}
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#2E2A33]/[0.06]">
                <span className="font-heading font-bold text-base text-[#2E2A33] flex items-center gap-2">
                  <FolderKanban className="w-4 h-4 text-[#C1BFFF]" />
                  Student Project Tracker Demo
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#C1BFFF]/20 text-[#2E2A33]">
                  Flask + MySQL CRUD
                </span>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-[#6B6470]">New Project Title:</label>
                <input
                  type="text"
                  value={trackerName}
                  onChange={(e) => setTrackerName(e.target.value)}
                  className="w-full text-xs font-mono p-2.5 rounded-xl bg-white/80 border border-[#2E2A33]/10 focus:outline-none focus:ring-2 focus:ring-[#C1BFFF]"
                />
              </div>

              <button
                onClick={() =>
                  setTrackerResult(`Record created — project: "${trackerName}", status: In progress`)
                }
                className="w-full py-2 px-4 rounded-xl bg-[#C1BFFF] hover:bg-[#C1BFFF]/90 text-[#2E2A33] font-semibold text-xs flex items-center justify-center gap-2 transition-all"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                Add Record To Database
              </button>

              {trackerResult && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 rounded-xl bg-[#C1BFFF]/20 border border-[#C1BFFF]/40 text-xs font-mono text-[#2E2A33] flex items-start gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#C1BFFF] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">{trackerResult}</span>
                    <span className="text-[11px] text-[#6B6470] mt-0.5 block">
                      Saved into local MySQL database table `projects`.
                    </span>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
