"use client";

import { useEffect, useRef, useState } from "react";
import ProjectFolder from "./ProjectFolder";
import {
  Menu,
  X,
  ShieldCheck,
  Pill,
  Utensils,
  FolderKanban,
  CheckCircle2,
  Play,
  Sparkles,
  Upload,
  Send,
  PlusCircle,
  Download,
  Printer,
  Award,
  GraduationCap,
  Briefcase,
  Mail,
  MapPin,
  ExternalLink,
  FileText,
  Code2,
} from "lucide-react";

const BG_IMAGE_1 =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_195923_b0ba8ace-1d1d-4f2c-9a28-1ab84b330680.png&w=1280&q=85";

const BG_IMAGE_2 =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_201152_bba90a12-bf12-459f-91f0-51f237dbaf3b.png&w=1280&q=85";

const SPOTLIGHT_R = 260;


function RevealLayer({ image }: { image: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const revealRef = useRef<HTMLDivElement | null>(null);
  const mouseRef = useRef({ x: -999, y: -999 });
  const smoothRef = useRef({ x: -999, y: -999 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const revealDiv = revealRef.current;
    if (!canvas || !revealDiv) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const updateDimensions = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("mousemove", handleMouseMove);

    const loop = () => {
      const mouse = mouseRef.current;
      const smooth = smoothRef.current;

      if (smooth.x === -999 && mouse.x !== -999) {
        smooth.x = mouse.x;
        smooth.y = mouse.y;
      } else if (mouse.x !== -999) {
        smooth.x += (mouse.x - smooth.x) * 0.1;
        smooth.y += (mouse.y - smooth.y) * 0.1;
      }

      if (smooth.x === -999 || smooth.y === -999) {
        revealDiv.style.maskImage = "none";
        revealDiv.style.webkitMaskImage = "none";
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const grad = ctx.createRadialGradient(
          smooth.x,
          smooth.y,
          0,
          smooth.x,
          smooth.y,
          SPOTLIGHT_R
        );

        grad.addColorStop(0, "rgba(255, 255, 255, 1)");
        grad.addColorStop(0.4, "rgba(255, 255, 255, 1)");
        grad.addColorStop(0.6, "rgba(255, 255, 255, 0.75)");
        grad.addColorStop(0.75, "rgba(255, 255, 255, 0.4)");
        grad.addColorStop(0.88, "rgba(255, 255, 255, 0.12)");
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.beginPath();
        ctx.arc(smooth.x, smooth.y, SPOTLIGHT_R, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        const maskUrl = canvas.toDataURL();
        const maskVal = `url(${maskUrl})`;
        revealDiv.style.maskImage = maskVal;
        revealDiv.style.webkitMaskImage = maskVal;
        revealDiv.style.maskSize = "100% 100%";
        (revealDiv.style as unknown as Record<string, string>).webkitMaskSize =
          "100% 100%";
        revealDiv.style.maskRepeat = "no-repeat";
        (revealDiv.style as unknown as Record<string, string>).webkitMaskRepeat =
          "no-repeat";
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", updateDimensions);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-20"
        style={{ display: "none" }}
      />
      <div
        ref={revealRef}
        className="fixed inset-0 bg-center bg-cover bg-no-repeat z-30 pointer-events-none will-change-transform"
        style={{
          backgroundImage: `url(${image})`,
          maskImage: "none",
          WebkitMaskImage: "none",
        }}
      />
    </>
  );
}

export default function LithosHero() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const education = [
    {
      institution: "AISSMS-College of Engineering, Pune",
      degree: "Bachelor of Engineering (B.E.) in Artificial Intelligence & Machine Learning (AIML)",
      period: "2024 – 2028",
      score: "GPA: 9.10 / 10.0 (up to 4th semester)",
    },
    {
      institution: "St. Mary's Junior College, Pune",
      degree: "12th grade (ISC Board)",
      period: "2022 – 2024",
      score: "Percentage: 93%",
    },
    {
      institution: "St. Mary's School, Pune",
      degree: "10th grade (ICSE)",
      period: "2009 – 2022",
      score: "Percentage: 96%",
    },
  ];

  const leadership = [
    {
      role: "Co-Head, Tattv Capital",
      period: "2026 – Present",
      description: "Lead the newsletter department under Tattv, overseeing content planning and publishing for the department club.",
    },
    {
      role: "Team Leader, Hackfusion 3.0",
      period: "2025",
      description: "Led a team through a competitive 24-hour hackathon, coordinating task delegation and delivery.",
    },
    {
      role: "Team Leader, Adobe University Hackathon",
      period: "2026 – Present",
      description: "Leading a team in Adobe's ongoing university-level hackathon.",
    },
  ];

  const achievements = [
    {
      title: "Deloitte Australia",
      subtitle: "Data Analytics Job Simulation",
      tag: "Simulation",
    },
    {
      title: "National Level Hackathon Kurukshetra 2025",
      subtitle: "24-Hour Hackathon, MIT ACSC, Pune",
      tag: "Participation Certificate",
    },
    {
      title: "OpenAI Academy x NxtWave Regional Buildathon",
      subtitle: "Maharashtra Region Buildathon",
      tag: "Participation Certificate",
    },
    {
      title: "OpenAI Academy x NxtWave Buildathon",
      subtitle: "Gen AI Workshop Completion Certificate",
      tag: "Completion Certificate",
    },
  ];

  return (
    <div
      className="relative min-h-screen bg-black text-white tracking-[-0.02em] selection:bg-[#e8702a]/40 selection:text-white"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* PERSISTENT FIXED FULL-VIEWPORT BACKGROUND */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Layer 1: Base Image (z-10) with Ken Burns Zoom */}
        <div
          className="absolute inset-0 bg-center bg-cover bg-no-repeat z-10 hero-zoom will-change-transform"
          style={{ backgroundImage: `url(${BG_IMAGE_1})` }}
        />

        {/* Layer 2: Reveal Canvas Layer (z-30) */}
        <RevealLayer image={BG_IMAGE_2} />
      </div>

      {/* Navigation (Fixed Top z-100) */}
      <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between p-4 sm:p-5 bg-black/80 backdrop-blur-md border-b border-white/10">
        {/* Left Brand */}
        <a href="#hero" className="flex items-center gap-3 group">
          <svg className="w-[26px] h-[26px]" viewBox="0 0 256 256" fill="#ffffff">
            <path d="M 256 256 L 128 256 L 0 128 L 128 128 Z M 256 128 L 128 128 L 0 0 L 128 0 Z" />
          </svg>
          <span className="text-white text-2xl font-playfair italic group-hover:text-[#e8702a] transition-colors">
            My Vault
          </span>
        </a>

        {/* Center Pill Nav Links */}
        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-3 py-1.5 items-center gap-1">
          <a
            href="#hero"
            className="text-white/80 hover:bg-white/20 hover:text-white transition-colors px-3.5 py-1 rounded-full text-xs font-medium"
          >
            About
          </a>
          <a
            href="#skills"
            className="text-white/80 hover:bg-white/20 hover:text-white transition-colors px-3.5 py-1 rounded-full text-xs font-medium"
          >
            Skills
          </a>
          <a
            href="#projects"
            className="text-white/80 hover:bg-white/20 hover:text-white transition-colors px-3.5 py-1 rounded-full text-xs font-medium"
          >
            Projects
          </a>
          <a
            href="#live-demos"
            className="text-white/80 hover:bg-white/20 hover:text-white transition-colors px-3.5 py-1 rounded-full text-xs font-medium"
          >
            Live Demos
          </a>
          <a
            href="#achievements"
            className="text-white/80 hover:bg-white/20 hover:text-white transition-colors px-3.5 py-1 rounded-full text-xs font-medium"
          >
            Achievements
          </a>
          <a
            href="#leadership"
            className="text-white/80 hover:bg-white/20 hover:text-white transition-colors px-3.5 py-1 rounded-full text-xs font-medium"
          >
            Leadership
          </a>
          <a
            href="#resume"
            className="text-white/80 hover:bg-white/20 hover:text-white transition-colors px-3.5 py-1 rounded-full text-xs font-medium"
          >
            Resume
          </a>
        </div>

        {/* Right Desktop CTA */}
        <a
          href="#resume"
          className="hidden md:block bg-[#e8702a] hover:bg-[#d2611f] text-white text-xs font-semibold px-5 py-2 rounded-full transition-colors shadow-sm"
        >
          Contact
        </a>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Navigation Menu"
          className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-16 z-[99] bg-black/95 backdrop-blur-lg p-6 space-y-3 text-white md:hidden border-b border-white/10">
          <div className="flex flex-col gap-2 font-medium text-sm">
            <a href="#hero" onClick={() => setMobileMenuOpen(false)} className="px-4 py-2 hover:text-[#e8702a]">About</a>
            <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="px-4 py-2 hover:text-[#e8702a]">Skills</a>
            <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="px-4 py-2 hover:text-[#e8702a]">Projects</a>
            <a href="#live-demos" onClick={() => setMobileMenuOpen(false)} className="px-4 py-2 hover:text-[#e8702a]">Live Demos</a>
            <a href="#achievements" onClick={() => setMobileMenuOpen(false)} className="px-4 py-2 hover:text-[#e8702a]">Achievements</a>
            <a href="#leadership" onClick={() => setMobileMenuOpen(false)} className="px-4 py-2 hover:text-[#e8702a]">Leadership</a>
            <a href="#resume" onClick={() => setMobileMenuOpen(false)} className="px-4 py-2 hover:text-[#e8702a]">Resume</a>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section id="hero" className="relative z-10 w-full overflow-hidden h-screen" style={{ height: "100dvh" }}>
        {/* Layer 3: Heading & Centered Subtext (z-50) */}
        <div className="absolute top-[12%] sm:top-[14%] left-0 right-0 flex flex-col items-center text-center px-5 pointer-events-none z-50 space-y-4">
          <h1 className="text-white leading-[0.95]">
            <span
              className="block font-playfair italic font-normal text-5xl sm:text-7xl md:text-8xl hero-anim hero-reveal"
              style={{ letterSpacing: "-0.05em", animationDelay: "0.25s" }}
            >
              Hello. I&apos;m
            </span>
            <span
              className="block font-normal text-5xl sm:text-7xl md:text-8xl -mt-1 hero-anim hero-reveal"
              style={{ letterSpacing: "-0.08em", animationDelay: "0.42s" }}
            >
              Amolika Saha.
            </span>
            <span
              className="block font-normal text-xl sm:text-2xl md:text-3xl mt-3 hero-anim hero-reveal"
              style={{ letterSpacing: "-0.03em", animationDelay: "0.58s" }}
            >
              AI systems engineer in the making.
            </span>
          </h1>

          <p
            className="text-sm text-white/80 leading-relaxed max-w-[620px] mx-auto hero-anim hero-fade text-center pt-1"
            style={{ animationDelay: "0.72s" }}
          >
            Third-year AIML engineering student building RAG pipelines, agentic AI systems, and full-stack AI products — from a fake-news detector with 85% accuracy to a conversational pharmacy platform with OCR and safety checks built in.
          </p>
        </div>

        {/* Layer 5: Bottom-Right Block (z-50) */}
        <div
          className="absolute bottom-10 sm:bottom-24 left-5 right-5 sm:left-auto sm:right-10 md:right-14 max-w-full sm:max-w-[260px] flex flex-col items-start gap-4 sm:gap-5 z-50 hero-anim hero-fade"
          style={{ animationDelay: "0.85s" }}
        >
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
            Four systems built end to end — from data pipeline to interface. See the live demos, or explore the code on GitHub.
          </p>

          <a
            href="#projects"
            className="bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-7 py-3 rounded-full transition-all hover:scale-[1.03] active:scale-95 hover:shadow-lg hover:shadow-[#e8702a]/30 inline-block"
          >
            Explore Projects
          </a>
        </div>
      </section>

      {/* SECTION 1: SKILLS (#skills) */}
      <section id="skills" className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 max-w-6xl mx-auto space-y-16">
        <div className="space-y-3 p-6 sm:p-8 rounded-3xl bg-black/80 backdrop-blur-xl border border-white/10 shadow-2xl">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#e8702a]" />
            <span className="font-mono text-xs text-[#e8702a] uppercase tracking-wider">
              01 // Technical Stack
            </span>
          </div>
          <h2 className="font-playfair italic text-4xl sm:text-5xl font-normal text-white">
            What I build with
          </h2>
        </div>

        {/* Node/Graph Visual */}
        <div className="p-8 sm:p-10 rounded-3xl bg-black/85 backdrop-blur-xl border border-white/15 space-y-8 relative overflow-hidden shadow-2xl">
          <div className="flex flex-col items-center justify-center space-y-6">
            {/* Root Node */}
            <div className="px-6 py-2.5 rounded-full bg-[#e8702a] text-white font-mono font-bold text-sm shadow-lg shadow-[#e8702a]/20 border border-[#e8702a]">
              AI Core
            </div>

            {/* Connecting lines & Branches */}
            <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              {/* Branch 1 */}
              <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3 hover:border-[#e8702a]/50 transition-colors">
                <div className="font-mono text-xs text-[#e8702a] font-semibold uppercase">
                  RAG / LLMs
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {["LangChain", "ChromaDB", "Ollama"].map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs px-2.5 py-1 rounded-md bg-white/10 text-white/90"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Branch 2 */}
              <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3 hover:border-[#e8702a]/50 transition-colors">
                <div className="font-mono text-xs text-[#e8702a] font-semibold uppercase">
                  Agentic AI
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {["Gemini API", "Ollama", "FastAPI"].map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs px-2.5 py-1 rounded-md bg-white/10 text-white/90"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Branch 3 */}
              <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3 hover:border-[#e8702a]/50 transition-colors">
                <div className="font-mono text-xs text-[#e8702a] font-semibold uppercase">
                  Deep Learning & Web
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {["Next.js", "Python", "FastAPI"].map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs px-2.5 py-1 rounded-md bg-white/10 text-white/90"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Tag Groups */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
          {/* Languages */}
          <div className="space-y-4 p-6 sm:p-7 rounded-3xl bg-black/85 backdrop-blur-xl border border-white/15 shadow-2xl">
            <h3 className="font-mono text-xs text-[#e8702a] uppercase tracking-wider">
              Languages
            </h3>
            <div className="flex flex-wrap gap-2">
              {["Python", "NumPy", "Pandas", "Java", "C++ (basics)"].map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/90 hover:border-[#e8702a] hover:text-[#e8702a] transition-all"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Frameworks & Tools */}
          <div className="space-y-4 p-6 sm:p-7 rounded-3xl bg-black/85 backdrop-blur-xl border border-white/15 shadow-2xl">
            <h3 className="font-mono text-xs text-[#e8702a] uppercase tracking-wider">
              Frameworks & Tools
            </h3>
            <div className="flex flex-wrap gap-2">
              {["Next.js", "Firebase Genkit", "Tailwind CSS", "Git"].map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/90 hover:border-[#e8702a] hover:text-[#e8702a] transition-all"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Currently exploring */}
          <div className="space-y-4 p-6 sm:p-7 rounded-3xl bg-black/85 backdrop-blur-xl border border-white/15 shadow-2xl">
            <h3 className="font-mono text-xs text-[#e8702a] uppercase tracking-wider">
              Currently Exploring
            </h3>
            <div className="flex flex-wrap gap-2">
              {["Agentic AI", "Deep learning", "LLM applications"].map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/90 hover:border-[#e8702a] hover:text-[#e8702a] transition-all"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: PROJECTS (#projects) */}
      <section id="projects" className="relative z-10 py-28 sm:py-32 px-5 sm:px-8 max-w-6xl mx-auto space-y-12">
        <div className="space-y-3 p-6 sm:p-8 rounded-3xl bg-black/80 backdrop-blur-xl border border-white/10 shadow-2xl">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#e8702a]" />
            <span className="font-mono text-xs text-[#e8702a] uppercase tracking-wider">
              02 // Featured Work
            </span>
          </div>
          <h2 className="font-playfair italic text-4xl sm:text-5xl font-normal text-white">
            Projects, not assignments
          </h2>
        </div>

        {/* Single folder — centered, contained block */}
        <div className="relative z-10 w-full flex justify-center items-center py-6 sm:py-10">
          <ProjectFolder
            color="#e8702a"
            size={1.3}
            projects={[
              {
                name: "Fake News Detector",
                description:
                  "RAG + vector similarity search, 85% accuracy on 2,000 articles, fully offline (Llama 3.2, ChromaDB).",
                status: "live",
                githubUrl:
                  "https://github.com/Amolika123/Rag_Based_Fake_News_Detector",
              },
              {
                name: "Agentic Pharmacy System",
                description:
                  "Conversational medicine ordering with OCR prescription reading and backend safety validation. FastAPI, React.",
                status: "live",
                githubUrl:
                  "https://github.com/Amolika123/Agentic-AI-Pharmacy-System",
                demoUrl:
                  "https://agentic-ai-pharmacy-system.vercel.app/",
              },
              {
                name: "NutrInspect",
                description:
                  "Food photo → nutrition analysis and healthier alternatives across 10+ categories. Next.js, Gemini API.",
                status: "live",
                githubUrl: "https://github.com/Amolika123/NutrInspect",
                demoUrl: "https://nutr-inspect.vercel.app/",
              },
              {
                name: "Student Project Tracker",
                description:
                  "CRUD app tracking students and their ongoing project work. Flask, MySQL, Python.",
                status: "in-progress",
                githubUrl:
                  "https://github.com/Amolika123/student_project_tracker",
              },
            ]}
          />
        </div>

        {/* NESTED LIVE DEMOS BLOCK (#live-demos) */}
        <div id="live-demos" className="pt-12 p-8 sm:p-10 rounded-3xl bg-black/85 backdrop-blur-xl border border-white/15 space-y-8 shadow-2xl">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#e8702a] animate-pulse" />
              <span className="font-mono text-xs text-[#e8702a] uppercase tracking-wider">
                Live Deployments
              </span>
            </div>
            <h3 className="font-playfair italic text-3xl sm:text-4xl text-white">
              Live Demos
            </h3>
            <p className="text-sm text-white/80 max-w-xl">
              Click below to launch the live web applications directly in your browser.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Demo 1: Agentic Pharmacy System */}
            <div className="p-7 sm:p-8 rounded-2xl bg-white/[0.03] border border-white/15 hover:border-[#e8702a]/50 transition-all flex flex-col justify-between space-y-6 shadow-xl">
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-bold text-lg text-white flex items-center gap-2.5">
                    <Pill className="w-5 h-5 text-[#e8702a]" />
                    Agentic AI Pharmacy System
                  </span>
                  <span className="font-mono text-xs px-3 py-1 rounded-full bg-[#e8702a]/20 text-[#e8702a] border border-[#e8702a]/30 font-semibold shrink-0">
                    Live
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  Conversational medicine ordering with OCR prescription reading, drug interaction safety checks, and full-stack AI logic.
                </p>
              </div>

              <a
                href="https://agentic-ai-pharmacy-system.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-6 rounded-xl bg-[#e8702a] hover:bg-[#d2611f] text-white font-bold text-sm sm:text-base flex items-center justify-center gap-3 transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-[#e8702a]/30"
              >
                <span>↗ Launch Live App</span>
              </a>
            </div>

            {/* Demo 2: NutrInspect */}
            <div className="p-7 sm:p-8 rounded-2xl bg-white/[0.03] border border-white/15 hover:border-[#e8702a]/50 transition-all flex flex-col justify-between space-y-6 shadow-xl">
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-bold text-lg text-white flex items-center gap-2.5">
                    <Utensils className="w-5 h-5 text-[#e8702a]" />
                    NutrInspect
                  </span>
                  <span className="font-mono text-xs px-3 py-1 rounded-full bg-[#e8702a]/20 text-[#e8702a] border border-[#e8702a]/30 font-semibold shrink-0">
                    Live
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  AI meal photo scanner delivering automated nutritional breakdowns, macronutrient analysis, and healthier food alternatives.
                </p>
              </div>

              <a
                href="https://nutr-inspect.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-6 rounded-xl bg-[#e8702a] hover:bg-[#d2611f] text-white font-bold text-sm sm:text-base flex items-center justify-center gap-3 transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-[#e8702a]/30"
              >
                <span>↗ Launch Live App</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: ACHIEVEMENTS (#achievements) */}
      <section id="achievements" className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 max-w-6xl mx-auto space-y-16">
        <div className="space-y-3 p-6 sm:p-8 rounded-3xl bg-black/80 backdrop-blur-xl border border-white/10 shadow-2xl">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#e8702a]" />
            <span className="font-mono text-xs text-[#e8702a] uppercase tracking-wider">
              03 // Recognition
            </span>
          </div>
          <h2 className="font-playfair italic text-4xl sm:text-5xl font-normal text-white">
            Certifications and competitions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((ach) => (
            <div
              key={ach.title}
              className="p-7 sm:p-8 rounded-3xl bg-black/85 backdrop-blur-xl border border-white/15 hover:border-[#e8702a]/50 transition-all flex flex-col justify-between space-y-4 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="font-bold text-lg text-white">{ach.title}</h3>
                  <p className="text-sm text-white/80">{ach.subtitle}</p>
                </div>
                <div className="p-2.5 rounded-xl bg-[#e8702a]/15 border border-[#e8702a]/30 shrink-0">
                  <Award className="w-5 h-5 text-[#e8702a]" />
                </div>
              </div>

              <span className="font-mono text-xs text-[#e8702a] pt-3 border-t border-white/10 inline-block">
                {ach.tag}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: LEADERSHIP (#leadership) */}
      <section id="leadership" className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 max-w-6xl mx-auto space-y-16">
        <div className="space-y-3 p-6 sm:p-8 rounded-3xl bg-black/80 backdrop-blur-xl border border-white/10 shadow-2xl">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#e8702a]" />
            <span className="font-mono text-xs text-[#e8702a] uppercase tracking-wider">
              04 // Initiative & Impact
            </span>
          </div>
          <h2 className="font-playfair italic text-4xl sm:text-5xl font-normal text-white">
            Leadership and experience
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {leadership.map((lead) => (
            <div
              key={lead.role}
              className="p-7 sm:p-8 rounded-3xl bg-black/85 backdrop-blur-xl border border-white/15 hover:border-[#e8702a]/50 transition-all flex flex-col justify-between space-y-6 shadow-2xl"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3 pb-3 border-b border-white/10">
                  <div className="p-2.5 rounded-xl bg-[#e8702a]/15 border border-[#e8702a]/30 shrink-0">
                    <Briefcase className="w-5 h-5 text-[#e8702a]" />
                  </div>
                  <span className="font-mono text-xs text-[#e8702a] px-3 py-1 rounded-full bg-[#e8702a]/10 border border-[#e8702a]/30 font-semibold">
                    {lead.period}
                  </span>
                </div>

                <h3 className="font-bold text-lg text-white leading-snug">{lead.role}</h3>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">{lead.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: RESUME (#resume) */}
      <section id="resume" className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 max-w-6xl mx-auto space-y-12">
        <div className="space-y-3 p-6 sm:p-8 rounded-3xl bg-black/80 backdrop-blur-xl border border-white/10 shadow-2xl">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#e8702a]" />
            <span className="font-mono text-xs text-[#e8702a] uppercase tracking-wider">
              05 // Documentation
            </span>
          </div>
          <h2 className="font-playfair italic text-4xl sm:text-5xl font-normal text-white">
            Resume
          </h2>
        </div>

        {/* Printable Detailed Resume Document Card */}
        <div className="p-8 sm:p-12 rounded-3xl bg-black/90 backdrop-blur-xl border border-white/15 space-y-10 shadow-2xl text-white">
          {/* Header Summary & Contact Info */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/15">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-3xl font-bold text-white tracking-tight">Amolika Saha</h3>
                <span className="font-mono text-xs px-3 py-1 rounded-full bg-[#e8702a]/20 text-[#e8702a] border border-[#e8702a]/40 font-semibold">
                  GPA: 9.10 / 10.0
                </span>
              </div>
              <p className="text-sm text-white/80 font-medium flex flex-wrap items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#e8702a]" />
                  Pune, Maharashtra, India
                </span>
                <a href="mailto:amolikasaha03@gmail.com" className="flex items-center gap-1.5 text-white/80 hover:text-[#e8702a] transition-colors">
                  <Mail className="w-4 h-4 text-[#e8702a]" />
                  amolikasaha03@gmail.com
                </a>
              </p>
            </div>

            {/* Quick Action Links */}
            <div className="flex flex-wrap items-center gap-3 no-print">
              <a
                href="https://github.com/Amolika123"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold flex items-center gap-2 transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                </svg>
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/amolika-saha-11191133a/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold flex items-center gap-2 transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.64a1.63 1.63 0 1 0 0 3.26 1.63 1.63 0 0 0 0-3.26z"/>
                </svg>
                LinkedIn
              </a>

              <a
                href="/Amolika_Saha_Resume.pdf"
                download="Amolika_Saha_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-[#e8702a] hover:bg-[#d2611f] text-white text-xs font-bold flex items-center gap-2 transition-all shadow-md shadow-[#e8702a]/20"
              >
                <Download className="w-4 h-4" />
                Download PDF
              </a>

              <a
                href="/Amolika_Saha_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold flex items-center gap-2 transition-all"
              >
                <Printer className="w-4 h-4" />
                View / Print Official Resume
              </a>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs text-[#e8702a] uppercase tracking-wider font-semibold">
              // Summary
            </h4>
            <p className="text-sm text-white/90 leading-relaxed max-w-4xl">
              Third-year B.E. AIML student with hands-on experience building AI Agents and developing AI-powered applications using LLMs, RAG pipelines, and full-stack frameworks. Proven ability to collect, preprocess, and analyze data through project work. Actively researching agentic AI and ML systems, eager to contribute to real-world model development and collaborative AI solutions.
            </p>
          </div>

          {/* Grid Layout: Education & Leadership */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
            {/* Education */}
            <div className="space-y-4 p-6 rounded-2xl bg-white/[0.03] border border-white/10">
              <h4 className="font-bold text-base text-white flex items-center gap-2.5 border-b border-white/10 pb-3">
                <GraduationCap className="w-5 h-5 text-[#e8702a]" />
                Education
              </h4>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div key={edu.institution} className="space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <h5 className="font-semibold text-sm text-white">{edu.institution}</h5>
                      <span className="font-mono text-[11px] text-white/60 shrink-0">{edu.period}</span>
                    </div>
                    <p className="text-xs text-white/80 italic">{edu.degree}</p>
                    <p className="text-xs font-mono text-[#e8702a] font-semibold">{edu.score}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Leadership & Roles */}
            <div className="space-y-4 p-6 rounded-2xl bg-white/[0.03] border border-white/10">
              <h4 className="font-bold text-base text-white flex items-center gap-2.5 border-b border-white/10 pb-3">
                <Briefcase className="w-5 h-5 text-[#e8702a]" />
                Leadership & Experience
              </h4>
              <div className="space-y-4">
                {leadership.map((lead) => (
                  <div key={lead.role} className="space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <h5 className="font-semibold text-sm text-white">{lead.role}</h5>
                      <span className="font-mono text-[11px] text-white/60 shrink-0">{lead.period}</span>
                    </div>
                    <p className="text-xs text-white/80 leading-relaxed">{lead.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-12 text-center text-xs font-mono text-white/50 space-y-1">
          <p>© {new Date().getFullYear()} My Vault — Amolika Saha</p>
          <p>Built with Next.js, React 18, TypeScript & Tailwind CSS</p>
        </div>
      </section>
    </div>
  );
}
