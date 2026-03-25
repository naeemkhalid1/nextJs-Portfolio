"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skillCategories } from "@/data/portfolio";
import { iconMap } from "@/lib/iconMap";

interface SkillBarProps {
  name: string;
  level: number;
  icon: string;
  index: number;
  isInView: boolean;
}

function SkillBar({ name, level, icon, index, isInView }: SkillBarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
      transition={{ delay: index * 0.07 + 0.2, duration: 0.5 }}
      className="group"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-base leading-none text-accent-cyan flex items-center">
            {(() => { const I = iconMap[icon]; return I ? <I size={16} /> : null; })()}
          </span>
          <span className="text-sm font-medium text-text-primary">{name}</span>
        </div>
        <motion.span
          className="text-xs font-semibold text-accent-cyan tabular-nums"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: index * 0.07 + 0.6 }}
        >
          {level}%
        </motion.span>
      </div>

      {/* Progress bar */}
      <div className="relative h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
        <motion.div
          className="skill-bar-fill"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{
            delay: index * 0.07 + 0.4,
            duration: 1.2,
            ease: [0.4, 0, 0.2, 1],
          }}
        />
        {/* Shimmer */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          initial={{ x: "-100%" }}
          animate={isInView ? { x: "200%" } : { x: "-100%" }}
          transition={{
            delay: index * 0.07 + 1.5,
            duration: 0.8,
            ease: "easeInOut",
          }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" ref={ref} className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/20 to-transparent pointer-events-none" />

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
            What I work with
          </motion.p>
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold"
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15 }}
          >
            Technical <span className="gradient-text">Skills</span>
          </motion.h2>
          <motion.p
            className="text-text-secondary mt-4 max-w-xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            5+ years of hands-on experience across the full stack
          </motion.p>
        </motion.div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: catIndex * 0.15 + 0.2, duration: 0.6 }}
              className="relative p-6 rounded-2xl bg-surface border border-white/[0.06] hover:border-accent-blue/20 transition-all duration-300 group overflow-hidden"
            >
              {/* Card glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              {/* Category header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center text-xl">
                  {category.emoji}
                </div>
                <div>
                  <h3 className="text-text-primary font-bold">{category.title}</h3>
                  <p className="text-text-muted text-xs">
                    {category.skills.length} technologies
                  </p>
                </div>
              </div>

              {/* Skills list */}
              <div className="space-y-4">
                {category.skills.map((skill, i) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    icon={skill.icon}
                    index={i + catIndex * 3}
                    isInView={isInView}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional badges */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
        >
          <p className="text-text-muted text-sm mb-5">Also experienced with</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "GraphQL",
              "Socket.io",
              "Redis",
              "AWS S3",
              "Stripe API",
              "SendGrid",
              "Swagger / OpenAPI",
              "Jest",
              "Webpack",
              "Nginx",
            ].map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: i * 0.05 + 0.9 }}
                className="px-4 py-1.5 rounded-full bg-surface border border-white/[0.06] text-text-secondary text-sm hover:border-accent-cyan/30 hover:text-accent-cyan transition-all duration-200 cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
