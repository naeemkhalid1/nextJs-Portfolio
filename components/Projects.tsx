"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { projects, type Project } from "@/data/portfolio";

interface ProjectCardProps {
  project: Project;
  index: number;
  isInView: boolean;
}

function ProjectCard({ project, index, isInView }: ProjectCardProps) {
  const isHighlighted = project.status === "in-development" && !!project.highlight;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ delay: index * 0.1 + 0.2, duration: 0.6, ease: "easeOut" }}
      className={`project-card group relative flex flex-col rounded-2xl bg-surface border transition-all duration-300 overflow-hidden ${
        isHighlighted
          ? "border-accent-blue/40 shadow-[0_0_30px_rgba(59,130,246,0.15)]"
          : "border-white/[0.06] hover:border-white/[0.12]"
      }`}
    >
      {/* Gradient top bar */}
      <div
        className="h-[3px] w-full"
        style={{
          background: `linear-gradient(90deg, ${project.gradientFrom}, ${project.gradientTo})`,
        }}
      />

      {/* Glow effect for highlighted card */}
      {isHighlighted && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at top left, ${project.gradientFrom}10 0%, transparent 60%)`,
          }}
        />
      )}

      {/* Hover gradient */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at top right, ${project.gradientFrom}08 0%, transparent 60%)`,
        }}
      />

      <div className="relative z-10 flex flex-col flex-1 p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap mb-1">
              <h3 className="text-text-primary font-bold text-lg leading-tight">
                {project.title}
              </h3>
              {/* Highlight badge */}
              {isHighlighted && (
                <motion.span
                  animate={{
                    boxShadow: [
                      "0 0 8px rgba(59,130,246,0.4)",
                      "0 0 16px rgba(59,130,246,0.7)",
                      "0 0 8px rgba(59,130,246,0.4)",
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="inline-flex items-center px-2.5 py-1 rounded-full bg-accent-blue/20 border border-accent-blue/40 text-accent-cyan text-xs font-semibold whitespace-nowrap"
                >
                  {project.highlight}
                </motion.span>
              )}
            </div>
            {project.role && (
              <p className="text-text-muted text-xs">{project.role}</p>
            )}
          </div>

          {/* Status badge */}
          <span
            className={`flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${
              project.status === "in-development"
                ? "bg-amber-500/10 border-amber-500/30 text-amber-400"
                : project.status === "live"
                ? "bg-green-500/10 border-green-500/30 text-green-400"
                : "bg-surface border-white/10 text-text-secondary"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                project.status === "in-development"
                  ? "bg-amber-400 animate-pulse"
                  : project.status === "live"
                  ? "bg-green-400"
                  : "bg-text-muted"
              }`}
            />
            {project.statusLabel}
          </span>
        </div>

        {/* Description */}
        <p className="text-text-secondary text-sm leading-relaxed flex-1 mb-5">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-lg text-xs font-medium transition-colors duration-200"
              style={{
                backgroundColor: `${project.gradientFrom}15`,
                border: `1px solid ${project.gradientFrom}25`,
                color: project.gradientFrom,
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" ref={ref} className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-cyan/[0.015] to-transparent pointer-events-none" />

      <div className="section-container">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.p
            className="text-accent-cyan text-sm font-medium tracking-widest uppercase mb-3"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.1 }}
          >
            My work
          </motion.p>
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold"
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15 }}
          >
            Featured <span className="gradient-text">Projects</span>
          </motion.h2>
          <motion.p
            className="text-text-secondary mt-4 max-w-xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            15+ end-to-end products delivered across SaaS, e-commerce, education, and service industries
          </motion.p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              isInView={isInView}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
        >
          <p className="text-text-secondary text-sm mb-4">
            Interested in working together on your next project?
          </p>
          <button
            onClick={() => {
              const el = document.getElementById("contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-accent-blue text-white font-semibold text-sm hover:bg-blue-600 transition-all duration-300 hover:shadow-glow hover:-translate-y-0.5"
          >
            Start a Project
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
