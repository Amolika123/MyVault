"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Cpu, Code, Layers, Sparkles } from "lucide-react";

interface Node {
  id: string;
  label: string;
  category: "root" | "branch" | "leaf";
  x: number;
  y: number;
  accent: string;
  description?: string;
}

interface Edge {
  source: string;
  target: string;
}

export default function Skills() {
  const [activeNode, setActiveNode] = useState<Node | null>(null);

  const nodes: Node[] = [
    // Root
    { id: "ai", label: "AI Core", category: "root", x: 260, y: 160, accent: "#FFB5AB", description: "Core Artificial Intelligence & Systems Architecture" },
    
    // Branches
    { id: "rag", label: "RAG & LLMs", category: "branch", x: 120, y: 80, accent: "#8FAE8B", description: "Retrieval-Augmented Generation & Vector Embeddings" },
    { id: "agentic", label: "Agentic AI", category: "branch", x: 400, y: 80, accent: "#B298E7", description: "Autonomous Task Planning, Tool Use & Workflows" },
    { id: "dl", label: "Deep Learning", category: "branch", x: 260, y: 270, accent: "#C1BFFF", description: "Neural Architectures, Vision & Machine Learning" },
    
    // Leaves
    { id: "langchain", label: "LangChain", category: "leaf", x: 50, y: 20, accent: "#8FAE8B", description: "LLM Pipeline Chaining & Prompt Engineering" },
    { id: "chromadb", label: "ChromaDB", category: "leaf", x: 190, y: 20, accent: "#8FAE8B", description: "Vector Database for Embedding Similarity" },
    { id: "ollama", label: "Ollama / Llama 3", category: "leaf", x: 330, y: 20, accent: "#B298E7", description: "Local Open-Source LLM Execution" },
    { id: "gemini", label: "Gemini API", category: "leaf", x: 470, y: 20, accent: "#B298E7", description: "Multimodal Vision & Generation API" },
    { id: "nextjs", label: "Next.js", category: "leaf", x: 150, y: 320, accent: "#C1BFFF", description: "Fullstack React Framework & App Router" },
    { id: "fastapi", label: "FastAPI", category: "leaf", x: 370, y: 320, accent: "#C1BFFF", description: "High-Performance Python Web Endpoints" },
  ];

  const edges: Edge[] = [
    { source: "ai", target: "rag" },
    { source: "ai", target: "agentic" },
    { source: "ai", target: "dl" },
    { source: "rag", target: "langchain" },
    { source: "rag", target: "chromadb" },
    { source: "agentic", target: "ollama" },
    { source: "agentic", target: "gemini" },
    { source: "dl", target: "nextjs" },
    { source: "dl", target: "fastapi" },
  ];

  const skillGroups = [
    {
      title: "Languages",
      accent: "bg-[#8FAE8B]/20 text-[#2E2A33] border-[#8FAE8B]/40",
      skills: ["Python", "NumPy", "Pandas", "Java", "C++ basics", "SQL"],
    },
    {
      title: "Frameworks & Tools",
      accent: "bg-[#B298E7]/20 text-[#2E2A33] border-[#B298E7]/40",
      skills: ["Next.js", "Firebase Genkit", "Tailwind CSS", "Git & GitHub", "FastAPI", "Flask", "ChromaDB"],
    },
    {
      title: "Currently Exploring",
      accent: "bg-[#FFB5AB]/20 text-[#2E2A33] border-[#FFB5AB]/40",
      skills: ["Agentic AI Orchestration", "Deep Learning Systems", "LLM Applications", "Autonomous Agents", "GATE Prep"],
    },
  ];

  const getNodePos = (id: string) => nodes.find((n) => n.id === id) || { x: 0, y: 0 };

  return (
    <section id="skills" className="py-20 md:py-28 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Section Header */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#B298E7]" />
            <span className="font-mono text-xs text-[#6B6470] uppercase tracking-wider">
              02 // Skills & Knowledge Graph
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#2E2A33]">
            Connected technical ecosystem.
          </h2>
          <p className="text-sm text-[#6B6470] max-w-xl">
            Interactive map of system dependencies, frameworks, and core AI domains—hover nodes to inspect relations.
          </p>
        </div>

        {/* Knowledge Graph Container */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4 overflow-hidden relative">
          <div className="flex items-center justify-between pb-2">
            <div className="flex items-center gap-2 font-mono text-xs text-[#6B6470]">
              <Sparkles className="w-4 h-4 text-[#B298E7]" />
              <span>AI_KNOWLEDGE_GRAPH_V2</span>
            </div>
            {activeNode ? (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-xs font-mono px-3 py-1 rounded-full border border-black/10 bg-white/80 text-[#2E2A33]"
              >
                <span className="font-bold">{activeNode.label}:</span> {activeNode.description}
              </motion.div>
            ) : (
              <span className="text-xs font-mono text-[#A099A6]">Hover nodes to explore</span>
            )}
          </div>

          {/* SVG Canvas */}
          <div className="relative w-full overflow-x-auto flex justify-center py-4">
            <svg viewBox="0 0 520 360" className="w-full max-w-[620px] h-auto drop-shadow-sm select-none">
              <defs>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8FAE8B" stopOpacity="0.48" />
                  <stop offset="28%" stopColor="#9DA7A8" stopOpacity="0.42" />
                  <stop offset="52%" stopColor="#B298E7" stopOpacity="0.38" />
                  <stop offset="76%" stopColor="#BAABEE" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#C1BFFF" stopOpacity="0.44" />
                </linearGradient>
              </defs>

              {/* Render Edges */}
              {edges.map((edge) => {
                const source = getNodePos(edge.source);
                const target = getNodePos(edge.target);
                const isHighlighted =
                  activeNode?.id === edge.source || activeNode?.id === edge.target;

                return (
                  <line
                    key={`${edge.source}-${edge.target}`}
                    x1={source.x}
                    y1={source.y}
                    x2={target.x}
                    y2={target.y}
                    stroke={isHighlighted ? "#2E2A33" : "url(#lineGrad)"}
                    strokeWidth={isHighlighted ? 2.5 : 1.5}
                    strokeDasharray={isHighlighted ? "none" : "3,3"}
                    className="transition-all duration-300"
                  />
                );
              })}

              {/* Render Nodes */}
              {nodes.map((node) => {
                const isSelected = activeNode?.id === node.id;
                const isRoot = node.category === "root";
                const isBranch = node.category === "branch";

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    onMouseEnter={() => setActiveNode(node)}
                    onMouseLeave={() => setActiveNode(null)}
                    className="cursor-pointer"
                  >
                    {/* Node background circle */}
                    <circle
                      r={isRoot ? 26 : isBranch ? 20 : 16}
                      fill={node.accent}
                      fillOpacity={isSelected ? 0.95 : 0.6}
                      stroke="#2E2A33"
                      strokeWidth={isSelected ? 2 : 1}
                      className="transition-all duration-200 hover:scale-125"
                    />

                    {/* Node Text Label */}
                    <text
                      y={isRoot ? 40 : isBranch ? 34 : 28}
                      textAnchor="middle"
                      className={`font-mono text-[11.5px] font-semibold fill-[#2E2A33] pointer-events-none ${
                        isSelected ? "font-bold underline" : ""
                      }`}
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Categorized Skill Tags Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card glass-card-hover rounded-2xl p-6 space-y-4"
            >
              <h3 className="font-heading font-bold text-lg text-[#2E2A33] flex items-center justify-between">
                <span>{group.title}</span>
                <span className="text-xs font-mono text-[#A099A6]">
                  {group.skills.length} items
                </span>
              </h3>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`text-xs font-mono font-medium px-3 py-1.5 rounded-full border transition-all duration-200 hover:scale-105 ${group.accent}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
