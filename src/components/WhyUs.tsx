"use client";

import { Terminal, BrainCircuit, GitFork } from "lucide-react";
import { motion } from "framer-motion";

interface ValueCard {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

const values: ValueCard[] = [
  {
    title: "Engineering-First",
    description: "Built by developers, for developers. We design command-line friendly architectures, clean desktop integration, and prioritize raw execution speed, stability, and control.",
    icon: Terminal,
    color: "text-blue-500 bg-blue-500/10 border-blue-500/20",
  },
  {
    title: "AI-Native Integration",
    description: "Artificial intelligence isn't an afterthought. Every software system is engineered from the ground up to integrate localized intelligence, custom ONNX models, and real-time inference.",
    icon: BrainCircuit,
    color: "text-violet-500 bg-violet-500/10 border-violet-500/20",
  },
  {
    title: "Completely Open Source",
    description: "Transparency is our foundation. We publish all our codebases, desktop layouts, and model configurations under permissive MIT licenses, welcoming community collaboration.",
    icon: GitFork,
    color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 100, damping: 15 },
  },
};

export default function WhyUs() {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-1/4 left-10 w-[250px] h-[250px] bg-primary/5 blur-[90px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-[300px] h-[300px] bg-accent/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="max-w-3xl mx-auto text-center mb-20 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-primary">
            Why NovaMindLab
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground font-sans">
            Rethinking AI & Desktop Software
          </h3>
          <p className="text-base text-text-secondary">
            We are a group of engineers building modern utility systems that bridge local native execution with advanced generative systems.
          </p>
        </div>

        {/* Values Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {values.map((val) => {
            const Icon = val.icon;
            return (
              <motion.div
                key={val.title}
                variants={itemVariants}
                className="group relative rounded-2xl glass p-8 flex flex-col items-start hover:border-primary/20 transition-all duration-300"
              >
                {/* Icon Container */}
                <div className={`p-3 rounded-xl border mb-6 ${val.color} group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6" />
                </div>

                {/* Title */}
                <h4 className="text-xl font-bold text-foreground mb-3 font-sans">
                  {val.title}
                </h4>

                {/* Description */}
                <p className="text-sm text-text-secondary leading-relaxed">
                  {val.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
