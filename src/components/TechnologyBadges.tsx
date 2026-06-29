"use client";

import { motion } from "framer-motion";

interface TechItem {
  name: string;
  category: "Languages" | "GUI & Rendering" | "AI & Vision" | "Modeling";
  color: string;
}

const technologies: TechItem[] = [
  { name: "Rust", category: "Languages", color: "from-orange-500 to-amber-600" },
  { name: "Electron", category: "GUI & Rendering", color: "from-cyan-400 to-blue-500" },
  { name: "TypeScript", category: "Languages", color: "from-blue-500 to-indigo-600" },
  { name: "Three.js", category: "GUI & Rendering", color: "from-slate-600 to-slate-900" },
  { name: "OpenCascade", category: "Modeling", color: "from-emerald-500 to-teal-600" },
  { name: "OpenCV", category: "AI & Vision", color: "from-red-500 to-orange-600" },
  { name: "YOLO", category: "AI & Vision", color: "from-yellow-500 to-amber-500" },
  { name: "ONNX", category: "AI & Vision", color: "from-blue-600 to-purple-600" },
  { name: "TensorFlow", category: "AI & Vision", color: "from-orange-600 to-red-500" },
  { name: "LLM", category: "AI & Vision", color: "from-violet-500 to-fuchsia-600" },
  { name: "WebGPU", category: "GUI & Rendering", color: "from-pink-500 to-rose-600" },
  { name: "AI Agents", category: "AI & Vision", color: "from-indigo-500 to-purple-600" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const badgeVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 150, damping: 12 },
  },
};

export default function TechnologyBadges() {
  return (
    <section id="technology" className="py-20 relative bg-background/50 border-t border-b border-surface-border">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[150px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
            Tech Stack
          </h2>
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-sans">
            Engineered with Industry-Leading Technologies
          </h3>
        </div>

        {/* Badges Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto"
        >
          {technologies.map((tech) => (
            <motion.div
              key={tech.name}
              variants={badgeVariants}
              whileHover={{ scale: 1.05, y: -2 }}
              className="relative cursor-default select-none"
            >
              {/* Outer Glowing Border Effect */}
              <div className={`absolute -inset-px rounded-xl bg-gradient-to-r ${tech.color} opacity-0 hover:opacity-100 blur-[3px] transition-opacity duration-300`} />
              
              {/* Main Badge Content */}
              <div className="relative glass px-5 py-3 rounded-xl flex flex-col items-center justify-center min-w-[120px] sm:min-w-[140px] text-center border-surface-border/80 bg-surface/30">
                <span className="text-sm font-semibold text-foreground tracking-tight">
                  {tech.name}
                </span>
                <span className="text-[10px] text-text-secondary mt-1 font-mono uppercase tracking-wider">
                  {tech.category}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
