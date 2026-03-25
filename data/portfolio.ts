// ============================================================
// PORTFOLIO DATA — Edit this file to update all content
// ============================================================

export interface Skill {
  name: string;
  level: number; // 0-100
  icon: string;
}

export interface SkillCategory {
  title: string;
  emoji: string;
  skills: Skill[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  status: "live" | "in-development" | "completed";
  statusLabel: string;
  role?: string;
  featured: boolean;
  highlight?: string; // special badge text
  gradientFrom: string;
  gradientTo: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  initials: string;
  role: string;
  type: string;
  dateRange: string;
  location: string;
  current: boolean;
  achievements: string[];
  tech: string[];
  accentColor: string;
}

export interface Stat {
  value: string;
  label: string;
  icon: string;
}

// ─── Personal Info ─────────────────────────────────────────
export const personalInfo = {
  name: "Naeem Khalid",
  title: "Senior MERN Stack & React Developer",
  tagline: "Building Scalable SaaS & Web Apps for Startups & Product Teams",
  location: "Lahore, Pakistan",
  timezone: "UTC+5 — Available during EU & Middle East business hours",
  email: "naeemkhalid0344@gmail.com",
  whatsapp: "+92-xxx-xxxxxxx",
  linkedin: "https://www.linkedin.com/in/naeem-khalid-a54638b7/",
  openTo: ["Remote (Global)", "Freelance", "Full-time", "Nearshore/European roles"],
  about: `I help startups, product teams, and businesses build scalable SaaS and web applications using the MERN stack. With 5+ years of experience as a Senior MERN Stack Developer, I've delivered 15+ end-to-end products across SaaS, e-commerce, education, travel, and service industries. I specialize in high-performance React frontends, robust Node.js/NestJS backends, and TypeScript-first codebases with microservices architecture.`,
  typingTexts: [
    "Senior React Developer",
    "MERN Stack Expert",
    "Full Stack Engineer",
    "TypeScript Developer",
  ],
};

// ─── Stats ─────────────────────────────────────────────────
export const stats: Stat[] = [
  { value: "5+", label: "Years Experience", icon: "⚡" },
  { value: "15+", label: "Projects Delivered", icon: "🚀" },
  { value: "3", label: "Companies", icon: "🏢" },
  { value: "Remote", label: "Available Globally", icon: "🌍" },
];

// ─── Skills ────────────────────────────────────────────────
export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    emoji: "🎨",
    skills: [
      { name: "React.js", level: 95, icon: "SiReact" },
      { name: "Next.js", level: 90, icon: "SiNextdotjs" },
      { name: "TypeScript", level: 90, icon: "SiTypescript" },
      { name: "Redux", level: 88, icon: "SiRedux" },
      { name: "Tailwind CSS", level: 92, icon: "SiTailwindcss" },
      { name: "Framer Motion", level: 82, icon: "SiFramer" },
      { name: "Vue.js", level: 80, icon: "SiVuedotjs" },
      { name: "Nuxt.js", level: 75, icon: "SiNuxtdotjs" },
    ],
  },
  {
    title: "Backend",
    emoji: "⚙️",
    skills: [
      { name: "Node.js", level: 92, icon: "SiNodedotjs" },
      { name: "NestJS", level: 88, icon: "SiNestjs" },
      { name: "Express.js", level: 90, icon: "SiExpress" },
      { name: "MongoDB", level: 88, icon: "SiMongodb" },
      { name: "PostgreSQL", level: 82, icon: "SiPostgresql" },
      { name: "REST APIs", level: 95, icon: "TbApi" },
      { name: "JWT Auth", level: 90, icon: "SiJsonwebtokens" },
      { name: "Microservices", level: 80, icon: "MdAccountTree" },
    ],
  },
  {
    title: "Tools & Mobile",
    emoji: "🛠️",
    skills: [
      { name: "Git & GitHub", level: 92, icon: "SiGithub" },
      { name: "Docker", level: 78, icon: "SiDocker" },
      { name: "Postman", level: 90, icon: "SiPostman" },
      { name: "Figma", level: 75, icon: "SiFigma" },
      { name: "Agile / Jira", level: 88, icon: "SiJira" },
      { name: "CI/CD", level: 80, icon: "SiGithubactions" },
      { name: "React Native", level: 78, icon: "TbBrandReactnative" },
    ],
  },
];

// ─── Projects ──────────────────────────────────────────────
export const projects: Project[] = [
  {
    id: "lalechat",
    title: "Lalechat",
    description:
      "A modern travel companion app built with React and TypeScript featuring real-time features, intelligent travel recommendations, and a fully scalable cloud architecture.",
    tech: ["React.js", "TypeScript", "Node.js", "MongoDB"],
    status: "in-development",
    statusLabel: "In Development",
    featured: true,
    highlight: "Currently Building 🚀",
    gradientFrom: "#3b82f6",
    gradientTo: "#06b6d4",
  },
  {
    id: "luxury-explorers-crm",
    title: "Luxury Explorers CRM",
    description:
      "Full-scale enterprise CRM handling accounting, HR, sales, invoicing, and operational workflows for a luxury services company. Includes role-based access control with secure REST APIs.",
    tech: ["React.js", "NestJS", "Node.js", "MongoDB", "PostgreSQL", "JWT Auth", "TypeScript"],
    status: "live",
    statusLabel: "Live",
    role: "Full Stack Developer",
    featured: true,
    gradientFrom: "#8b5cf6",
    gradientTo: "#3b82f6",
  },
  {
    id: "beyonderis-crm",
    title: "Beyonderis CRM",
    description:
      "Enterprise-grade CRM platform built with React and Node.js handling complex business workflows, client management, and operational dashboards with real-time data sync.",
    tech: ["React.js", "Node.js", "MongoDB", "Express.js", "Redux", "REST APIs"],
    status: "live",
    statusLabel: "Live",
    role: "MERN Developer",
    featured: true,
    gradientFrom: "#06b6d4",
    gradientTo: "#0891b2",
  },
  {
    id: "washland-uae",
    title: "Washland UAE",
    description:
      "On-demand laundry service platform for the UAE market with custom UI/UX, online booking system, service management, and real-time order tracking.",
    tech: ["React.js", "Node.js", "MongoDB", "Express.js"],
    status: "live",
    statusLabel: "Live",
    role: "Full Stack Developer",
    featured: false,
    gradientFrom: "#10b981",
    gradientTo: "#06b6d4",
  },
  {
    id: "optionsgeek",
    title: "OptionsGeek",
    description:
      "Online education platform with course management, user authentication, interactive learning features, progress tracking, and comprehensive admin dashboard.",
    tech: ["React.js", "Next.js", "Node.js", "MongoDB"],
    status: "live",
    statusLabel: "Live",
    role: "Full Stack Developer",
    featured: false,
    gradientFrom: "#f59e0b",
    gradientTo: "#ef4444",
  },
  {
    id: "ireport",
    title: "IReport",
    description:
      "Cross-platform mobile application for incident reporting with real-time push notifications, dashboard analytics, and comprehensive admin panel for management.",
    tech: ["React Native", "Node.js", "MongoDB", "REST APIs"],
    status: "live",
    statusLabel: "Live",
    role: "Full Stack Developer",
    featured: false,
    gradientFrom: "#ec4899",
    gradientTo: "#8b5cf6",
  },
];

// ─── Experience ────────────────────────────────────────────
export const experiences: ExperienceItem[] = [
  {
    id: "micro-data-tech",
    company: "Micro Data Tech Solutions",
    initials: "MD",
    role: "Senior MERN Stack Developer",
    type: "Hybrid",
    dateRange: "Feb 2025 – Present",
    location: "Lahore, Pakistan",
    current: true,
    achievements: [
      "Led end-to-end development of Medisen, a multi-role healthcare system serving doctors, patients, and physicians",
      "Built fully responsive, SEO-friendly frontend with Vue.js and Nuxt.js",
      "Engineered backend with NestJS and PostgreSQL using modular architecture with performance optimization",
      "Improved API performance by optimizing complex SQL queries, reducing response times by 40%",
      "Managed CI/CD pipeline and full server deployment with zero-downtime releases",
    ],
    tech: ["Vue.js", "Nuxt.js", "NestJS", "PostgreSQL", "TypeScript", "Microservices", "MongoDB", "Node.js"],
    accentColor: "#3b82f6",
  },
  {
    id: "beyond-eris",
    company: "Beyond Eris Solutions",
    initials: "BE",
    role: "MERN Stack Developer",
    type: "Hybrid",
    dateRange: "May 2022 – Feb 2025",
    location: "Lahore, Pakistan",
    current: false,
    achievements: [
      "Delivered 4 high-impact scalable web applications including enterprise CRMs used by 100+ users daily",
      "Built responsive React.js frontends with Redux state management for complex application workflows",
      "Integrated MongoDB, Express.js, and Node.js for RESTful APIs and real-time features",
      "Followed Agile methodologies, CI/CD pipelines, unit testing, and rigorous code review processes",
    ],
    tech: ["React.js", "Node.js", "MongoDB", "Redux", "TypeScript", "Express.js"],
    accentColor: "#06b6d4",
  },
  {
    id: "gigalabs",
    company: "Gigalabs",
    initials: "GL",
    role: "Full Stack Engineer",
    type: "Hybrid",
    dateRange: "Mar 2021 – Apr 2022",
    location: "Lahore, Pakistan",
    current: false,
    achievements: [
      "Developed 5+ web applications from scratch using the MERN stack",
      "Built RESTful APIs with Node.js and Express.js with robust MongoDB integration",
      "Developed responsive React.js frontends with Redux for state management",
      "Collaborated with cross-functional teams following best practices and code standards",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Redux", "JavaScript"],
    accentColor: "#8b5cf6",
  },
];

// ─── Tech Stack Icons (for About section) ──────────────────
export const techStackIcons = [
  { name: "React", icon: "SiReact", color: "#61dafb" },
  { name: "Next.js", icon: "SiNextdotjs", color: "#ffffff" },
  { name: "TypeScript", icon: "SiTypescript", color: "#3178c6" },
  { name: "Node.js", icon: "SiNodedotjs", color: "#68a063" },
  { name: "NestJS", icon: "SiNestjs", color: "#e0234e" },
  { name: "MongoDB", icon: "SiMongodb", color: "#4db33d" },
  { name: "PostgreSQL", icon: "SiPostgresql", color: "#336791" },
  { name: "Docker", icon: "SiDocker", color: "#2496ed" },
];
