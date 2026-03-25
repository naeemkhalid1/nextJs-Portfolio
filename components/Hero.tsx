"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolio";
import { iconMap } from "@/lib/iconMap";

const techIcons = [
  { icon: "SiReact",      color: "#61dafb", label: "React",      x: "10%", y: "20%", delay: 0 },
  { icon: "SiNextdotjs",  color: "#ffffff", label: "Next.js",    x: "85%", y: "15%", delay: 0.5 },
  { icon: "SiNodedotjs",  color: "#68a063", label: "Node.js",    x: "92%", y: "55%", delay: 1 },
  { icon: "SiMongodb",    color: "#4db33d", label: "MongoDB",    x: "8%",  y: "65%", delay: 1.5 },
  { icon: "SiTypescript", color: "#3178c6", label: "TypeScript", x: "78%", y: "80%", delay: 2 },
  { icon: "SiNestjs",     color: "#e0234e", label: "NestJS",     x: "20%", y: "85%", delay: 0.8 },
  { icon: "SiPostgresql", color: "#336791", label: "PostgreSQL", x: "50%", y: "8%",  delay: 1.2 },
  { icon: "SiDocker",     color: "#2496ed", label: "Docker",     x: "65%", y: "88%", delay: 0.3 },
];

function useTypingEffect(texts: string[], speed = 80, deleteSpeed = 40, pause = 2000) {
  const [displayText, setDisplayText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const currentText = texts[textIndex];

    const tick = () => {
      if (!isDeleting) {
        if (displayText.length < currentText.length) {
          setDisplayText(currentText.slice(0, displayText.length + 1));
          timeoutRef.current = setTimeout(tick, speed);
        } else {
          timeoutRef.current = setTimeout(() => setIsDeleting(true), pause);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(currentText.slice(0, displayText.length - 1));
          timeoutRef.current = setTimeout(tick, deleteSpeed);
        } else {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % texts.length);
        }
      }
    };

    timeoutRef.current = setTimeout(tick, isDeleting ? deleteSpeed : speed);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [displayText, isDeleting, textIndex, texts, speed, deleteSpeed, pause]);

  return displayText;
}

export default function Hero() {
  const typedText = useTypingEffect(personalInfo.typingTexts);

  const handleScrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(59,130,246,0.8) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59,130,246,0.8) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-blue/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-cyan/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Floating Tech Icons */}
      {techIcons.map((tech, i) => (
        <motion.div
          key={tech.label}
          className="absolute hidden lg:flex items-center gap-2 pointer-events-none"
          style={{ left: tech.x, top: tech.y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 0.6, 0.6, 0],
            scale: [0, 1, 1, 0.8],
            y: [0, -10, -10, -20],
          }}
          transition={{
            duration: 8,
            delay: tech.delay + 1.5,
            repeat: Infinity,
            repeatDelay: 4,
          }}
        >
          <div className="w-9 h-9 rounded-xl bg-surface/80 border border-white/[0.06] flex items-center justify-center shadow-lg backdrop-blur-sm">
            {(() => { const I = iconMap[tech.icon]; return I ? <I size={18} style={{ color: tech.color }} /> : null; })()}
          </div>
          <span className="text-text-muted text-xs font-medium bg-surface/60 backdrop-blur-sm px-2 py-1 rounded-lg border border-white/[0.04]">
            {tech.label}
          </span>
        </motion.div>
      ))}

      {/* Main content */}
      <div className="section-container relative z-10 text-center pt-24 pb-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          {/* Open to work badge */}
          <motion.div variants={itemVariants}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
              </span>
              Open to Remote Opportunities
            </div>
          </motion.div>

          {/* Greeting */}
          <motion.div variants={itemVariants} className="space-y-2">
            <p className="text-text-secondary text-lg sm:text-xl font-light tracking-wide">
              Hi, I&apos;m
            </p>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight">
              <span className="gradient-text">Naeem Khalid</span>
            </h1>
          </motion.div>

          {/* Typing animation */}
          <motion.div variants={itemVariants} className="h-12 flex items-center">
            <div className="text-xl sm:text-2xl md:text-3xl font-semibold text-text-primary">
              <span className="text-text-secondary font-light">I&apos;m a </span>
              <span className="text-accent-cyan">{typedText}</span>
              <span className="cursor-blink text-accent-blue ml-0.5">|</span>
            </div>
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="max-w-2xl text-text-secondary text-base sm:text-lg leading-relaxed"
          >
            {personalInfo.tagline}
          </motion.p>

          {/* Location */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-2 text-text-muted text-sm"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-accent-blue"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {personalInfo.location} &middot; {personalInfo.timezone}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 mt-2"
          >
            <motion.button
              onClick={() => handleScrollTo("projects")}
              className="group relative px-8 py-4 rounded-xl bg-gradient-to-r from-accent-blue to-accent-cyan text-white font-semibold text-sm overflow-hidden shadow-glow hover:shadow-[0_0_40px_rgba(59,130,246,0.5)] transition-all duration-300"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10 flex items-center gap-2">
                View My Work
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  className="group-hover:translate-x-1 transition-transform"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.button>

            <motion.button
              onClick={() => handleScrollTo("contact")}
              className="group px-8 py-4 rounded-xl bg-transparent border border-accent-blue/40 text-accent-blue font-semibold text-sm hover:bg-accent-blue/10 hover:border-accent-blue transition-all duration-300"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="flex items-center gap-2">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                Let&apos;s Talk
              </span>
            </motion.button>
          </motion.div>

          {/* Open to labels */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-2 mt-2"
          >
            {personalInfo.openTo.map((item) => (
              <span
                key={item}
                className="px-3 py-1 rounded-full bg-surface/60 border border-white/[0.06] text-text-muted text-xs"
              >
                {item}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.6 }}
      >
        <span className="text-text-muted text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          className="w-[1px] h-12 bg-gradient-to-b from-accent-blue/60 to-transparent"
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "top" }}
        />
      </motion.div>
    </section>
  );
}
