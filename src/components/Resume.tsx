"use client";

import { motion } from "framer-motion";
import { Download, Printer, FileText, CheckCircle2, GraduationCap, Code } from "lucide-react";

export default function Resume() {
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <section id="resume" className="py-20 md:py-28 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Section Header */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#C1BFFF]" />
            <span className="font-mono text-xs text-[#6B6470] uppercase tracking-wider">
              05 // Curriculum Vitae
            </span>
          </div>
          {/* Exact section title requirement: "Resume" */}
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#2E2A33]">
            Resume
          </h2>
        </div>

        {/* Official Printable Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-3xl p-6 sm:p-10 space-y-8 border border-[#2E2A33]/15 shadow-sm"
        >
          {/* Header Summary */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-[#2E2A33]/10">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="font-heading font-extrabold text-2xl sm:text-3xl text-[#2E2A33]">
                  Amolika Saha
                </span>
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-[#8FAE8B]/20 text-[#2E2A33] font-semibold border border-[#8FAE8B]/40">
                  9.10 CGPA
                </span>
              </div>
              <p className="text-sm font-medium text-[#6B6470] flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#8FAE8B]" />
                3rd Year B.E. AIML Candidate — AISSMS College of Engineering, Pune
              </p>
            </div>

            {/* Print & Download Action Buttons */}
            <div className="flex items-center gap-3 no-print">
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/80 hover:bg-white text-[#2E2A33] font-semibold text-xs border border-[#2E2A33]/15 transition-colors hover:scale-105 whitespace-nowrap shrink-0"
              >
                <Printer className="w-3.5 h-3.5" />
                Print
              </button>

              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C1BFFF] hover:bg-[#B298E7] text-[#2E2A33] font-semibold text-xs transition-colors hover:scale-105 border border-[#2E2A33]/10 whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                Download PDF
              </button>
            </div>
          </div>

          {/* Quick Resume Overview Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
            <div className="space-y-3">
              <h3 className="font-heading font-bold text-base text-[#2E2A33] flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#B298E7]" />
                Academic Background
              </h3>
              <ul className="space-y-2 text-[#6B6470] list-disc list-inside text-xs leading-relaxed font-sans">
                <li><strong className="text-[#2E2A33]">Degree:</strong> B.E. Artificial Intelligence & Machine Learning</li>
                <li><strong className="text-[#2E2A33]">Institution:</strong> AISSMS College of Engineering, Pune</li>
                <li><strong className="text-[#2E2A33]">Grade / Score:</strong> 9.10 Cumulative Grade Point Average</li>
                <li><strong className="text-[#2E2A33]">Key Coursework:</strong> Machine Learning, Data Structures & Algorithms, Deep Learning, Database Management Systems, Linear Algebra.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-heading font-bold text-base text-[#2E2A33] flex items-center gap-2">
                <Code className="w-4 h-4 text-[#8FAE8B]" />
                Technical Competencies
              </h3>
              <ul className="space-y-2 text-[#6B6470] list-disc list-inside text-xs leading-relaxed font-sans">
                <li><strong className="text-[#2E2A33]">Languages:</strong> Python (NumPy, Pandas, PyTorch), Java, C++, SQL</li>
                <li><strong className="text-[#2E2A33]">Frameworks:</strong> Next.js, FastAPI, Flask, Tailwind CSS, LangChain</li>
                <li><strong className="text-[#2E2A33]">AI & Vector Tools:</strong> Ollama, Llama 3.2, ChromaDB, Gemini Vision API</li>
                <li><strong className="text-[#2E2A33]">Engineering Practices:</strong> Git version control, RAG architecture, agent safety rules</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
