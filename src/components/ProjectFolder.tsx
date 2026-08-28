"use client";

import { useState } from "react";
import "./ProjectFolder.css";

interface Project {
  name: string;
  description?: string;
  status: "live" | "in-progress";
  githubUrl: string;
  demoUrl?: string;
}

interface ProjectFolderProps {
  color?: string;
  size?: number;
  projects: Project[];
}

const darkenColor = (hex: string, percent: number) => {
  let color = hex.startsWith("#") ? hex.slice(1) : hex;
  if (color.length === 3)
    color = color
      .split("")
      .map((c) => c + c)
      .join("");
  const num = parseInt(color.slice(0, 6), 16);
  let r = (num >> 16) & 0xff,
    g = (num >> 8) & 0xff,
    b = num & 0xff;
  r = Math.max(0, Math.min(255, Math.floor(r * (1 - percent))));
  g = Math.max(0, Math.min(255, Math.floor(g * (1 - percent))));
  b = Math.max(0, Math.min(255, Math.floor(b * (1 - percent))));
  return (
    "#" +
    ((1 << 24) + (r << 16) + (g << 8) + b)
      .toString(16)
      .slice(1)
      .toUpperCase()
  );
};

export default function ProjectFolder({
  color = "#e8702a",
  size = 1.3,
  projects,
}: ProjectFolderProps) {
  const [open, setOpen] = useState(false);
  const folderBack = darkenColor(color, 0.15);

  const toggle = () => {
    setOpen((prev) => !prev);
  };

  return (
    <div className={`project-folder-wrap ${open ? "open" : ""}`}>
      {open && (
        <div className="project-cards-row">
          {projects.map((proj) => (
            <div key={proj.name} className="project-card-flat">
              <span className="paper-title">{proj.name}</span>
              <span className={`paper-status ${proj.status}`}>
                {proj.status === "live" ? "Live on GitHub" : "In progress"}
              </span>
              <div className="paper-links">
                {proj.demoUrl && (
                  <a
                    href={proj.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="paper-link demo-link"
                    onClick={(e) => e.stopPropagation()}
                  >
                    ↗ Live Demo
                  </a>
                )}
                <a
                  href={proj.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="paper-link"
                  onClick={(e) => e.stopPropagation()}
                >
                  ↗ GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      <div
        className="folder-icon-btn"
        onClick={toggle}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle();
          }
        }}
        aria-expanded={open}
        aria-label={`${open ? "Close" : "Open"} projects`}
        style={{ transform: `scale(${size})` }}
      >
        <div
          className={`project-folder ${open ? "open" : ""}`}
          style={
            {
              "--folder-color": color,
              "--folder-back-color": folderBack,
            } as React.CSSProperties
          }
        >
          <div className="folder__back">
            <div className="folder__front" />
            <div className="folder__front right" />
          </div>
        </div>
      </div>

      <div className="folder-label">
        <span className="folder-title">Projects</span>
        {!open && <span className="folder-tap">Tap Me !!</span>}
      </div>
    </div>
  );
}
