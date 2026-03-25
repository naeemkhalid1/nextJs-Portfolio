"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experiences } from "@/data/portfolio";

export default function Experience() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" ref={ref} className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/30 to-transparent pointer-events-none" />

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
            My journey
          </motion.p>
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold"
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15 }}
          >
            Work <span className="gradient-text">Experience</span>
          </motion.h2>
          <motion.p
            className="text-text-secondary mt-4 max-w-xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            5+ years building production-grade applications across 3 companies
          </motion.p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line */}
          <motion.div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[1px] timeline-line"
            style={{ transformOrigin: "top" }}
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut", delay: 0.3 }}
          />

          <div className="space-y-12">
            {experiences.map((exp, i) => {
              const isEven = i % 2 === 0;
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? -50 : 50 }}
                  transition={{ delay: i * 0.2 + 0.4, duration: 0.7, ease: "easeOut" }}
                  className={`relative flex gap-6 md:gap-0 ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10 top-7">
                    <motion.div
                      className="w-4 h-4 rounded-full border-2 border-background"
                      style={{ backgroundColor: exp.accentColor }}
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : { scale: 0 }}
                      transition={{ delay: i * 0.2 + 0.6, type: "spring", bounce: 0.5 }}
                    />
                    <motion.div
                      className="absolute inset-0 rounded-full animate-ping"
                      style={{ backgroundColor: `${exp.accentColor}40` }}
                      animate={exp.current ? { scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] } : { opacity: 0 }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </div>

                  {/* Spacer for center line on md+ */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Card */}
                  <div className={`flex-1 ml-14 md:ml-0 ${isEven ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <div className="group relative p-6 rounded-2xl bg-surface border border-white/[0.06] hover:border-white/[0.12] transition-all duration-300 overflow-hidden">
                      {/* Accent top bar */}
                      <div
                        className="absolute top-0 left-0 right-0 h-[2px]"
                        style={{
                          background: `linear-gradient(90deg, ${exp.accentColor}, transparent)`,
                        }}
                      />

                      {/* Hover glow */}
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                        style={{
                          background: `radial-gradient(ellipse at top left, ${exp.accentColor}08 0%, transparent 60%)`,
                        }}
                      />

                      <div className="relative z-10">
                        {/* Company header */}
                        <div className={`flex items-start gap-4 mb-4 ${isEven ? "md:flex-row-reverse" : ""}`}>
                          {/* Company logo */}
                          <div
                            className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm text-white"
                            style={{ backgroundColor: `${exp.accentColor}20`, border: `1px solid ${exp.accentColor}30` }}
                          >
                            <span style={{ color: exp.accentColor }}>{exp.initials}</span>
                          </div>

                          <div className={`flex-1 ${isEven ? "md:text-right" : ""}`}>
                            <div className="flex items-center gap-2 flex-wrap mb-0.5">
                              <h3 className="text-text-primary font-bold text-base">
                                {exp.company}
                              </h3>
                              {exp.current && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-medium">
                                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                                  Current
                                </span>
                              )}
                            </div>
                            <p className="text-accent-cyan font-semibold text-sm">{exp.role}</p>
                            <div className={`flex items-center gap-3 mt-1 text-xs text-text-muted flex-wrap ${isEven ? "md:justify-end" : ""}`}>
                              <span className="flex items-center gap-1">
                                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                  <line x1="16" y1="2" x2="16" y2="6" />
                                  <line x1="8" y1="2" x2="8" y2="6" />
                                  <line x1="3" y1="10" x2="21" y2="10" />
                                </svg>
                                {exp.dateRange}
                              </span>
                              <span>•</span>
                              <span className="flex items-center gap-1">
                                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                  <circle cx="12" cy="10" r="3" />
                                </svg>
                                {exp.location} · {exp.type}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Achievements */}
                        <ul className={`space-y-2 mb-5 ${isEven ? "md:text-right" : ""}`}>
                          {exp.achievements.map((achievement, j) => (
                            <li
                              key={j}
                              className={`flex gap-2 text-sm text-text-secondary leading-relaxed ${isEven ? "md:flex-row-reverse" : ""}`}
                            >
                              <span className="flex-shrink-0 mt-[5px]">
                                <svg
                                  width="12"
                                  height="12"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  strokeWidth="2.5"
                                  strokeLinecap="round"
                                  style={{ stroke: exp.accentColor }}
                                >
                                  <path d="M20 6L9 17l-5-5" />
                                </svg>
                              </span>
                              {achievement}
                            </li>
                          ))}
                        </ul>

                        {/* Tech stack */}
                        <div className={`flex flex-wrap gap-2 ${isEven ? "md:justify-end" : ""}`}>
                          {exp.tech.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-lg text-xs font-medium"
                              style={{
                                backgroundColor: `${exp.accentColor}12`,
                                border: `1px solid ${exp.accentColor}25`,
                                color: exp.accentColor,
                              }}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
