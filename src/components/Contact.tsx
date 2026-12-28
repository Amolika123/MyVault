"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Copy, Check, ArrowUpRight } from "lucide-react";

function LinkedinIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-1.3.7-2.12 1.76-2.12 1.15 0 1.5.8 1.5 2.15v4.9h2.79M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.74a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2Z" />
    </svg>
  );
}

function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
    </svg>
  );
}


export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "amolikasaha03@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const contactLinks = [
    {
      title: "Email",
      value: email,
      href: `mailto:${email}`,
      icon: Mail,
      accent: "bg-[#8FAE8B]/20 text-[#2E2A33] border-[#8FAE8B]/40",
      action: "mailto",
    },
    {
      title: "LinkedIn",
      value: "linkedin.com/in/amolika-saha-11191133a",
      href: "https://linkedin.com/in/amolika-saha-11191133a",
      icon: LinkedinIcon,
      accent: "bg-[#C1BFFF]/20 text-[#2E2A33] border-[#C1BFFF]/40",
      action: "external",
    },
    {
      title: "GitHub",
      value: "github.com/Amolika123",
      href: "https://github.com/Amolika123",
      icon: GithubIcon,
      accent: "bg-[#B298E7]/20 text-[#2E2A33] border-[#B298E7]/40",
      action: "external",
    },
  ];

  return (
    <section id="contact" className="py-20 md:py-28 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Section Header */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#8FAE8B]" />
            <span className="font-mono text-xs text-[#6B6470] uppercase tracking-wider">
              06 // Get In Touch
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#2E2A33]">
            Let's collaborate or discuss AI engineering opportunities.
          </h2>
          <p className="text-sm text-[#6B6470] max-w-lg">
            Always open to discussing AI/ML internship roles, research projects, or open-source software collaboration.
          </p>
        </div>

        {/* Contact Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contactLinks.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-bold text-lg text-[#2E2A33]">
                      {item.title}
                    </span>
                    <div className={`p-2.5 rounded-xl border ${item.accent}`}>
                      <Icon className="w-4.5 h-4.5 text-[#2E2A33]" />
                    </div>
                  </div>

                  <p className="font-mono text-xs text-[#6B6470] truncate select-all">
                    {item.value}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-[#2E2A33]/[0.06]">
                  {item.action === "mailto" && (
                    <button
                      onClick={handleCopyEmail}
                      className="p-2 rounded-full border border-[#2E2A33]/10 bg-white/60 hover:bg-white text-[#2E2A33] transition-all"
                      title="Copy Email Address"
                    >
                      {copied ? (
                        <Check className="w-3.5 h-3.5 text-[#8FAE8B]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  )}

                  <a
                    href={item.href}
                    target={item.action === "external" ? "_blank" : undefined}
                    rel={item.action === "external" ? "noopener noreferrer" : undefined}
                    className="w-full inline-flex items-center justify-center gap-2 py-2 px-4 rounded-full bg-[#C1BFFF] hover:bg-[#B298E7] text-[#2E2A33] font-semibold text-xs transition-colors whitespace-nowrap"
                  >
                    <span>Connect on {item.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="pt-12 text-center border-t border-[#2E2A33]/10 text-xs font-mono text-[#A099A6] space-y-1">
          <p>© {new Date().getFullYear()} My Vault — Built for Amolika Saha</p>
          <p>Designed with Next.js, React, TypeScript, Tailwind CSS & Framer Motion</p>
        </div>
      </div>
    </section>
  );
}
