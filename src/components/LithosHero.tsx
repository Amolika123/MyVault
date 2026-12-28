"use client";

import { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  Pill,
  Utensils,
  Satellite,
  ShieldCheck,
  Download,
  Printer,
  Award,
  GraduationCap,
  Briefcase,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

const BG_IMAGE_1 =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_195923_b0ba8ace-1d1d-4f2c-9a28-1ab84b330680.png&w=1280&q=85";

const BG_IMAGE_2 =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_201152_bba90a12-bf12-459f-91f0-51f237dbaf3b.png&w=1280&q=85";

const SPOTLIGHT_R = 260;

function RevealLayer({ image }: { image: string }) {
  const revealRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef({ x: -999, y: -999 });
  const smoothRef = useRef({ x: -999, y: -999 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const revealDiv = revealRef.current;
    if (!revealDiv) return;

    const prefersReduced =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(hover: hover)").matches;
    if (prefersReduced) return;

    const buildMask = (x: number, y: number) =>
      `radial-gradient(circle ${SPOTLIGHT_R}px at ${x.toFixed(1)}px ${y.toFixed(1)}px, ` +
      `rgba(255,255,255,1) 0%, ` +
      `rgba(255,255,255,0.96) 24%, ` +
      `rgba(255,255,255,0.85) 42%, ` +
      `rgba(255,255,255,0.67) 56%, ` +
      `rgba(255,255,255,0.46) 68%, ` +
      `rgba(255,255,255,0.27) 79%, ` +
      `rgba(255,255,255,0.12) 88%, ` +
      `rgba(255,255,255,0.03) 95%, ` +
      `rgba(255,255,255,0) 100%)`;

    const loop = () => {
      const target = targetRef.current;
      const smooth = smoothRef.current;

      if (smooth.x === -999 && target.x !== -999) {
        smooth.x = target.x;
        smooth.y = target.y;
      } else {
        smooth.x += (target.x - smooth.x) * 0.14;
        smooth.y += (target.y - smooth.y) * 0.14;
      }

      const maskVal = buildMask(smooth.x, smooth.y);
      revealDiv.style.maskImage = maskVal;
      revealDiv.style.webkitMaskImage = maskVal;
      revealDiv.style.opacity = "1";

      if (Math.abs(target.x - smooth.x) > 0.3 || Math.abs(target.y - smooth.y) > 0.3) {
        rafRef.current = requestAnimationFrame(loop);
      } else {
        rafRef.current = null;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(loop);
      }
    };

    const handlePointerLeave = () => {
      revealDiv.style.opacity = "0";
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      ref={revealRef}
      className="fixed inset-0 bg-center bg-cover bg-no-repeat z-30 pointer-events-none transition-opacity duration-300"
      style={{
        backgroundImage: `url(${image})`,
        opacity: 0,
        willChange: "opacity",
      }}
    />
  );
}

export default function LithosHero() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "About", href: "#hero" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Achievements", href: "#achievements" },
    { label: "Leadership", href: "#leadership" },
    { label: "Resume", href: "#resume" },
  ];

  const projects = [
    {
      title: "Agentic AI Pharmacy System",
      icon: Pill,
      badge: "Live now",
      badgeLive: true,
      description:
        "Conversational medicine ordering with OCR prescription reading, validation checks, and reliable backend healthcare workflows.",
      demoUrl: "https://agentic-ai-pharmacy-system.vercel.app/",
      githubUrl: "https://github.com/Amolika123/Agentic-AI-Pharmacy-System",
    },
    {
      title: "NutrInspect",
      icon: Utensils,
      badge: "Live now",
      badgeLive: true,
      description:
        "AI meal photo analyzer delivering automated nutritional breakdowns and healthier alternatives across 10+ food categories.",
      demoUrl: "https://nutr-inspect.vercel.app/",
      githubUrl: "https://github.com/Amolika123/NutrInspect",
    },
    {
      title: "OreCast",
      icon: Satellite,
      badge: "On GitHub",
      badgeLive: false,
      description:
        "Satellite intelligence ML pipeline combining Sentinel-2 imagery, SRTM elevation data, and Random Forest modelling to map manganese prospectivity.",
      githubUrl: "https://github.com/Amolika123/OreCast",
    },
    {
      title: "RAG-Based Fake News Detector",
      icon: ShieldCheck,
      badge: "On GitHub",
      badgeLive: false,
      description:
        "Offline retrieval-augmented classification pipeline with semantic search in ChromaDB and Llama 3.2 via Ollama — 85% accuracy on 2,000 articles.",
      githubUrl: "https://github.com/Amolika123/Rag_Based_Fake_News_Detector",
    },
  ];

  const skillGroups = [
    {
      title: "Languages & Core ML",
      items: [
        "Python",
        "Java",
        "C++ (Basics)",
        "Scikit-learn",
        "TensorFlow",
        "NumPy",
        "Pandas",
      ],
    },
    {
      title: "Frameworks & Tools",
      items: [
        "Next.js",
        "Firebase Genkit",
        "Tailwind CSS",
        "Google Earth Engine",
        "Jupyter Notebook",
        "VS Code",
        "Git",
        "GitHub",
      ],
    },
    {
      title: "AI & Research Areas",
      items: [
        "RAG Pipelines",
        "LLM Integration",
        "Vector Embeddings",
        "Semantic Search",
        "Computer Vision & OCR",
        "Feature Engineering",
        "Predictive Modelling",
        "Deep Learning",
      ],
    },
  ];

  const education = [
    {
      institution: "AISSMS College of Engineering, Pune",
      degree:
        "B.E. in Artificial Intelligence & Machine Learning (AIML)",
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
      description:
        "Lead the newsletter department under Tattv, overseeing content planning and publishing for the department club.",
    },
    {
      role: "Team Leader, Hackfusion 3.0",
      period: "2025",
      description:
        "Led a team through a competitive 24-hour hackathon, coordinating task delegation and delivery.",
    },
    {
      role: "Team Leader, Adobe University Hackathon",
      period: "2026 – Present",
      description:
        "Leading a team in Adobe's ongoing university-level hackathon.",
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
      tag: "Participation",
    },
    {
      title: "OpenAI Academy x NxtWave Regional Buildathon",
      subtitle: "Maharashtra Region Buildathon",
      tag: "Participation",
    },
    {
      title: "OpenAI Academy x NxtWave Buildathon",
      subtitle: "Gen AI Workshop Completion Certificate",
      tag: "Completion",
    },
  ];

  return (
    <div className="relative min-h-svh overflow-x-clip bg-[#0d0a08] text-[#f4eee7] font-sans selection:bg-[#e06a26]/35 selection:text-[#f4eee7]">
      {/* Persistent Fixed Full-Viewport Background */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0 bg-center bg-cover bg-no-repeat z-10 hero-zoom"
          style={{ backgroundImage: `url(${BG_IMAGE_1})` }}
        />
        <RevealLayer image={BG_IMAGE_2} />
        <div className="absolute inset-0 z-40 bg-grain opacity-[0.03] pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-[36svh] z-40 eased-scrim-top" />
        <div className="absolute inset-x-0 bottom-0 h-[38svh] z-40 eased-scrim-bottom" />
      </div>

      {/* Navigation */}
      <nav
        aria-label="Primary"
        className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-[#0d0a08]/75 backdrop-blur-md border-b border-[#f4eee7]/[0.07]"
      >
        <a
          href="#hero"
          className="flex items-center gap-2.5 group whitespace-nowrap shrink-0"
        >
          <svg
            className="w-5 h-5 shrink-0"
            viewBox="0 0 256 256"
            fill="#f4eee7"
            aria-hidden="true"
          >
            <path d="M 256 256 L 128 256 L 0 128 L 128 128 Z M 256 128 L 128 128 L 0 0 L 128 0 Z" />
          </svg>
          <span className="text-[1.0625rem] font-semibold tracking-[-0.02em] text-[#f4eee7] group-hover:text-[#e06a26] transition-colors">
            Amolika Saha
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="type-caption hover:text-[#f4eee7] transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="#resume"
          className="hidden lg:inline-flex items-center justify-center bg-[#e06a26] hover:bg-[#c85b1d] text-[#f4eee7] text-[0.8125rem] font-medium leading-none px-4 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0"
        >
          Contact
        </a>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="lg:hidden text-[#f4eee7] p-2 hover:bg-[#f4eee7]/10 rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile / Tablet Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-[61px] z-[99] bg-[#120d0a]/96 backdrop-blur-md px-5 py-5 lg:hidden border-b border-[#f4eee7]/[0.08]">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-[0.9375rem] font-medium text-[#e4d9ce] hover:bg-[#f4eee7]/[0.06] hover:text-[#f4eee7] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#resume"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-3 inline-flex items-center justify-center bg-[#e06a26] hover:bg-[#c85b1d] text-[#f4eee7] text-[0.8125rem] font-medium px-5 py-3 rounded-full transition-colors whitespace-nowrap"
            >
              Contact
            </a>
          </div>
        </div>
      )}

      {/* Hero Section — minimal, clean, svh height */}
      <section
        id="hero"
        className="relative z-10 w-full h-[100svh] flex items-center justify-center px-5 sm:px-8 overflow-hidden"
      >
        <div className="flex flex-col items-center text-center pointer-events-none z-50">
          <h1 className="text-[#f4eee7] leading-[1.02]">
            <span
              className="block font-playfair italic font-normal text-[clamp(2.75rem,6.5vw,5.25rem)] tracking-[-0.025em] hero-anim hero-reveal text-[#f4eee7]/92"
              style={{ animationDelay: "0.2s" }}
            >
              Hello. I&apos;m
            </span>
            <span
              className="block font-sans font-semibold text-[clamp(2.85rem,7vw,5.75rem)] tracking-[-0.04em] mt-1 hero-anim hero-reveal"
              style={{ animationDelay: "0.35s" }}
            >
              Amolika Saha.
            </span>
          </h1>
        </div>
      </section>

      {/* Content Container — uniform vertical rhythm & typography */}
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pb-20 space-y-24 sm:space-y-32">
        {/* SECTION 1: SKILLS */}
        <section id="skills" className="scroll-mt-24 space-y-8">
          <header className="space-y-2.5">
            <p className="type-label">Technical Stack</p>
            <h2 className="type-heading">What I build with</h2>
          </header>

          {/* Compact Core Architecture Summary */}
          <div className="surface-panel rounded-2xl p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-3">
                <h3 className="type-subheading">RAG &amp; LLMs</h3>
                <p className="type-body">
                  Retrieval pipelines, embeddings, semantic search, and local inference with LangChain, ChromaDB, and Ollama.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="type-subheading">Agentic &amp; Applied AI</h3>
                <p className="type-body">
                  Conversational workflows, OCR ingestion, backend validation, and multimodal apps with Gemini API and FastAPI.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="type-subheading">ML &amp; Geospatial</h3>
                <p className="type-body">
                  Predictive modelling, feature engineering, and remote sensing pipelines using Python, Scikit-learn, and Earth Engine.
                </p>
              </div>
            </div>
          </div>

          {/* 3 Uniform Skill Tag Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="surface-panel surface-panel-interactive rounded-2xl p-6 sm:p-7 space-y-5"
              >
                <h3 className="type-subheading">{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((tag) => (
                    <span key={tag} className="pill-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 2: PROJECTS */}
        <section id="projects" className="scroll-mt-24 space-y-8">
          <header id="live-demos" className="scroll-mt-24 space-y-2.5">
            <p className="type-label">Featured Work</p>
            <h2 className="type-heading">Projects</h2>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {projects.map((proj) => {
              const Icon = proj.icon;
              return (
                <div
                  key={proj.title}
                  className="surface-panel surface-panel-interactive rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="type-subheading flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-[#b0a193] shrink-0" aria-hidden="true" />
                        {proj.title}
                      </h3>
                      <span
                        className={`text-[0.8125rem] font-medium px-2.5 py-1 rounded-full whitespace-nowrap shrink-0 ${
                          proj.badgeLive
                            ? "bg-[#e06a26]/15 text-[#f2b48a]"
                            : "bg-[#f4eee7]/[0.06] text-[#c4b7aa]"
                        }`}
                      >
                        {proj.badge}
                      </span>
                    </div>
                    <p className="type-body">{proj.description}</p>
                  </div>

                  {proj.demoUrl ? (
                    <div className="flex items-center gap-3">
                      <a
                        href={proj.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#e06a26] hover:bg-[#c85b1d] text-[#f4eee7] text-[0.8125rem] font-semibold transition-colors whitespace-nowrap"
                      >
                        <span>Launch Live App</span>
                        <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </a>
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl bg-[#e06a26] hover:bg-[#c85b1d] text-[#f4eee7] text-[0.8125rem] font-semibold transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  ) : (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-xl bg-[#e06a26] hover:bg-[#c85b1d] text-[#f4eee7] text-[0.8125rem] font-semibold transition-colors whitespace-nowrap"
                    >
                      <span>View on GitHub</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 3: ACHIEVEMENTS */}
        <section id="achievements" className="scroll-mt-24 space-y-8">
          <header className="space-y-2.5">
            <p className="type-label">Recognition</p>
            <h2 className="type-heading">Certifications and competitions</h2>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {achievements.map((ach) => (
              <div
                key={ach.title}
                className="surface-panel surface-panel-interactive rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <h3 className="type-subheading">{ach.title}</h3>
                    <p className="type-body">{ach.subtitle}</p>
                  </div>
                  <Award className="w-4 h-4 text-[#9c8d7f] shrink-0 mt-1" aria-hidden="true" />
                </div>
                <span className="type-caption w-fit">{ach.tag}</span>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4: LEADERSHIP */}
        <section id="leadership" className="scroll-mt-24 space-y-8">
          <header className="space-y-2.5">
            <p className="type-label">Initiative &amp; Impact</p>
            <h2 className="type-heading">Leadership and experience</h2>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {leadership.map((lead) => (
              <div
                key={lead.role}
                className="surface-panel surface-panel-interactive rounded-2xl p-6 sm:p-7 flex flex-col gap-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <Briefcase className="w-4 h-4 text-[#9c8d7f] shrink-0" aria-hidden="true" />
                  <span className="font-mono text-[0.8125rem] text-[#9c8d7f] whitespace-nowrap">
                    {lead.period}
                  </span>
                </div>
                <div className="space-y-2">
                  <h3 className="type-subheading">{lead.role}</h3>
                  <p className="type-body">{lead.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 5: RESUME */}
        <section id="resume" className="scroll-mt-24 space-y-8">
          <header className="space-y-2.5">
            <p className="type-label">Curriculum Vitae</p>
            <h2 className="type-heading">Resume</h2>
          </header>

          <div className="surface-panel rounded-2xl p-7 sm:p-10 space-y-10">
            {/* Resume Header */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-[1.5rem] font-semibold tracking-[-0.025em] text-[#f4eee7]">
                    Amolika Saha
                  </h3>
                  <span className="font-mono text-[0.8125rem] font-medium px-2.5 py-1 rounded-full bg-[#e06a26]/15 text-[#f2b48a] whitespace-nowrap">
                    GPA 9.10 / 10.0
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.875rem] text-[#c4b7aa]">
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <MapPin className="w-4 h-4 text-[#9c8d7f] shrink-0" aria-hidden="true" />
                    Pune, Maharashtra, India
                  </span>
                  <a
                    href="tel:+919921607551"
                    className="inline-flex items-center gap-1.5 font-mono text-[0.8125rem] hover:text-[#f4eee7] transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-[#9c8d7f] shrink-0" aria-hidden="true" />
                    +91-9921607551
                  </a>
                  <a
                    href="mailto:amolikasaha03@gmail.com"
                    className="inline-flex items-center gap-1.5 hover:text-[#f4eee7] transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4 text-[#9c8d7f] shrink-0" aria-hidden="true" />
                    amolikasaha03@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 no-print">
                <a
                  href="https://github.com/Amolika123"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-tag inline-flex items-center gap-2"
                >
                  GitHub
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href="https://www.linkedin.com/in/amolika-saha-11191133a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-tag inline-flex items-center gap-2"
                >
                  LinkedIn
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href="/Amolika_Saha_Resume.pdf"
                  download="Amolika_Saha_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#e06a26] hover:bg-[#c85b1d] text-[#f4eee7] text-[0.8125rem] font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  Download PDF
                </a>
                <a
                  href="/Amolika_Saha_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-tag inline-flex items-center gap-2"
                >
                  <Printer className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  View PDF
                </a>
              </div>
            </div>

            {/* Summary */}
            <div className="space-y-2.5">
              <h4 className="type-meta-heading">Summary</h4>
              <p className="type-body max-w-3xl">
                Third-year B.E. Artificial Intelligence and Machine Learning student with a strong foundation in machine learning, deep learning, and Python-based AI development. Hands-on experience in image-derived data analysis, ML pipeline development, feature extraction, predictive modelling, and AI-powered healthcare applications. Interested in research at the intersection of computer vision, medical image analysis, and AI-assisted healthcare, with a focus on developing intelligent systems for real-world clinical applications.
              </p>
            </div>

            {/* Education & Leadership — clean open columns (no nested box clutter) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-2">
              <div className="space-y-5">
                <h4 className="type-meta-heading flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[#9c8d7f] shrink-0" aria-hidden="true" />
                  Education
                </h4>
                <div className="space-y-5">
                  {education.map((edu) => (
                    <div key={edu.institution} className="space-y-1">
                      <div className="flex items-start justify-between gap-3">
                        <h5 className="text-[0.9375rem] font-semibold text-[#f4eee7]">
                          {edu.institution}
                        </h5>
                        <span className="font-mono text-[0.8125rem] text-[#9c8d7f] whitespace-nowrap shrink-0">
                          {edu.period}
                        </span>
                      </div>
                      <p className="type-body">{edu.degree}</p>
                      <p className="font-mono text-[0.8125rem] text-[#e8a87c] font-medium">
                        {edu.score}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-5">
                <h4 className="type-meta-heading flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-[#9c8d7f] shrink-0" aria-hidden="true" />
                  Leadership &amp; Experience
                </h4>
                <div className="space-y-5">
                  {leadership.map((lead) => (
                    <div key={lead.role} className="space-y-1">
                      <div className="flex items-start justify-between gap-3">
                        <h5 className="text-[0.9375rem] font-semibold text-[#f4eee7]">
                          {lead.role}
                        </h5>
                        <span className="font-mono text-[0.8125rem] text-[#9c8d7f] whitespace-nowrap shrink-0">
                          {lead.period}
                        </span>
                      </div>
                      <p className="type-body">{lead.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-8 text-center text-[0.8125rem] text-[#9c8d7f] space-y-1">
          <p>© {new Date().getFullYear()} Amolika Saha</p>
          <p>Built with Next.js 16, React 19, TypeScript &amp; Tailwind CSS</p>
        </footer>
      </div>
    </div>
  );
}
