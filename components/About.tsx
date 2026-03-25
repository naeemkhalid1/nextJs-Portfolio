"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { personalInfo, stats, techStackIcons } from "@/data/portfolio";
import { iconMap } from "@/lib/iconMap";

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const leftVariants = {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
  };

  const rightVariants = {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
  };

  return (
    <section id="about" ref={ref} className="py-24 lg:py-32 relative">
      {/* Section background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-blue/[0.02] to-transparent pointer-events-none" />

      <div className="section-container">
        {/* Section header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.p variants={itemVariants} className="text-accent-cyan text-sm font-medium tracking-widest uppercase mb-3">
            Get to know me
          </motion.p>
          <motion.h2 variants={itemVariants} className="text-3xl sm:text-4xl md:text-5xl font-bold text-text-primary">
            About <span className="gradient-text">Me</span>
          </motion.h2>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left column — Stats */}
          <motion.div
            variants={leftVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-8"
          >
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ delay: i * 0.1 + 0.3, duration: 0.5 }}
                  className="relative group p-6 rounded-2xl bg-surface border border-white/[0.06] hover:border-accent-blue/30 transition-all duration-300 overflow-hidden"
                >
                  {/* Hover glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="relative z-10">
                    <div className="text-2xl mb-2">{stat.icon}</div>
                    <div className="text-3xl font-bold gradient-text">{stat.value}</div>
                    <div className="text-text-secondary text-sm mt-1">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Tech stack icons */}
            <div>
              <p className="text-text-secondary text-sm font-medium mb-4 uppercase tracking-wider">
                Core Tech Stack
              </p>
              <div className="flex flex-wrap gap-3">
                {techStackIcons.map((tech, i) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                    transition={{ delay: i * 0.08 + 0.5, type: "spring", bounce: 0.4 }}
                    className="group relative"
                  >
                    <div className="w-12 h-12 rounded-xl bg-surface border border-white/[0.06] hover:border-accent-blue/40 flex items-center justify-center hover:scale-110 transition-all duration-200 cursor-default shadow-inner-glow">
                      {(() => { const I = iconMap[tech.icon]; return I ? <I size={22} style={{ color: tech.color }} /> : null; })()}
                    </div>
                    {/* Tooltip */}
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 rounded-lg bg-surface-light border border-white/[0.08] text-text-primary text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10 shadow-lg">
                      {tech.name}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-surface-light" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Location & availability */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 }}
              className="p-5 rounded-2xl bg-surface border border-white/[0.06] space-y-3"
            >
              <div className="flex items-center gap-3 text-sm">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span className="text-text-secondary">{personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span className="text-text-secondary">{personalInfo.timezone}</span>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {personalInfo.openTo.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-accent-blue text-xs font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right column — About text */}
          <motion.div
            variants={rightVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-6"
          >
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-text-primary">
                Senior MERN Stack & React Developer
              </h3>
              <div className="space-y-4 text-text-secondary text-base leading-relaxed">
                {personalInfo.about.split(". ").reduce((acc: string[][], sentence, i, arr) => {
                  const paraIndex = Math.floor(i / 2);
                  if (!acc[paraIndex]) acc[paraIndex] = [];
                  acc[paraIndex].push(sentence + (i < arr.length - 1 ? "." : ""));
                  return acc;
                }, []).map((para, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 15 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: i * 0.15 + 0.4 }}
                  >
                    {para.join(" ")}
                  </motion.p>
                ))}
              </div>
            </div>

            {/* What I bring */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="p-6 rounded-2xl bg-surface border border-white/[0.06] space-y-4"
            >
              <h4 className="text-text-primary font-semibold text-sm uppercase tracking-wider">
                What I bring to your team
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "TypeScript-first codebase",
                  "Microservices architecture",
                  "High-performance React UIs",
                  "Scalable REST & GraphQL APIs",
                  "Database optimization",
                  "CI/CD & DevOps practices",
                ].map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: i * 0.08 + 0.7 }}
                    className="flex items-center gap-2 text-sm text-text-secondary"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="2.5"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    {item}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent-blue text-white font-medium text-sm hover:bg-blue-600 transition-all duration-300 hover:shadow-glow hover:-translate-y-0.5"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                View LinkedIn
              </a>
              <button
                onClick={() => {
                  const el = document.getElementById("contact");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-accent-blue/30 text-accent-blue font-medium text-sm hover:bg-accent-blue/10 transition-all duration-300 hover:-translate-y-0.5"
              >
                Contact Me
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
