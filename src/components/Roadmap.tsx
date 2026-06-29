"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Circle, Clock } from "lucide-react";

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  status: "completed" | "active" | "planned";
  details: string[];
}

const roadmapEvents: TimelineEvent[] = [
  {
    year: "2025 - Q1",
    title: "AIShare Grabber Launch",
    description: "Released the initial open-source Electron-Rust core platform to the community.",
    status: "completed",
    details: [
      "Engineered high-performance Rust bindings for Electron API",
      "Integrated real-time sharing analysis pipelines",
      "Achieved 10k+ downloads in first three months"
    ],
  },
  {
    year: "2026 - Q2",
    title: "AI CAD Platform Core",
    description: "Launch the WebGPU-accelerated intelligent 3D CAD modeling suite.",
    status: "active",
    details: [
      "Integrate OpenCascade modeling library bindings",
      "Build dynamic Three.js rendering viewports with CAD overlays",
      "Deploy custom AI model predicting face extrusion drafts"
    ],
  },
  {
    year: "2026 - Q4",
    title: "OpenSCAD AI Generator",
    description: "Introduce natural language prompt parsing to parameterizable OpenSCAD generation.",
    status: "planned",
    details: [
      "Fine-tune specialized coding agent LLM models on OpenSCAD syntax",
      "Enable instant browser-based 3D CAD live previewing",
      "Implement multi-turn prompt debugging for complex parts"
    ],
  },
  {
    year: "2027 & Future",
    title: "Expanding the Desktop AI Ecosystem",
    description: "Roll out additional practical utilities mapping neural computing directly onto localized desktop application suites.",
    status: "planned",
    details: [
      "Establish native cross-platform AI model packaging frameworks",
      "Optimize local model quantization formats for CPU/NPU desktop setups",
      "Build collaborative local-first multi-agent systems"
    ],
  },
];

const timelineVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const nodeVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: "spring" as const, stiffness: 100, damping: 15 },
  },
};

export default function Roadmap() {
  const getStatusIcon = (status: TimelineEvent["status"]) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="w-5 h-5 text-emerald-500 bg-background rounded-full" />;
      case "active":
        return <Clock className="w-5 h-5 text-amber-500 bg-background rounded-full animate-pulse" />;
      case "planned":
        return <Circle className="w-5 h-5 text-text-secondary bg-background rounded-full" />;
    }
  };

  return (
    <section id="roadmap" className="py-24 bg-background relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-0 w-[350px] h-[350px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-primary">
            Project Roadmap
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground font-sans">
            Our Journey & Future Vision
          </h3>
          <p className="text-base text-text-secondary max-w-xl mx-auto">
            Review the historical launches, current developmental focus, and planned future AI initiatives.
          </p>
        </div>

        {/* Timeline Line & Node Container */}
        <motion.div
          variants={timelineVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative pl-8 sm:pl-32 border-l border-surface-border space-y-12 ml-4 sm:ml-0"
        >
          {roadmapEvents.map((evt, idx) => (
            <motion.div
              key={evt.title}
              variants={nodeVariants}
              className="relative group"
            >
              {/* Year label on the left (Desktop only) */}
              <div className="absolute hidden sm:block left-[-160px] top-1 text-right w-28">
                <span className="text-sm font-semibold text-primary font-mono bg-primary/5 px-2.5 py-1 rounded-md border border-primary/10">
                  {evt.year}
                </span>
              </div>

              {/* Status node dot overlaying the timeline border line */}
              <div className="absolute left-[-41px] top-1 z-20 flex items-center justify-center">
                {getStatusIcon(evt.status)}
              </div>

              {/* Mobile Year Badge */}
              <div className="sm:hidden mb-2">
                <span className="text-xs font-semibold text-primary font-mono bg-primary/5 px-2 py-0.5 rounded border border-primary/10">
                  {evt.year}
                </span>
              </div>

              {/* Main Card Content */}
              <div className="glass rounded-xl p-6 md:p-8 hover:border-primary/25 transition-all duration-300">
                <h4 className="text-lg font-bold text-foreground mb-2 font-sans group-hover:text-primary transition-colors">
                  {evt.title}
                </h4>
                <p className="text-sm text-text-secondary leading-relaxed mb-4">
                  {evt.description}
                </p>

                {/* Sub Bullet Details */}
                <ul className="space-y-2">
                  {evt.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start text-xs text-text-secondary">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 mr-2 shrink-0" />
                      <span className="leading-relaxed">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
