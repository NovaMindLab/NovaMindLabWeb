"use client";

import Link from "next/link";
import { Share2, Box, Layers, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const GithubIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="currentColor"
    stroke="none"
  >
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

interface Project {
  id: string;
  name: string;
  description: string;
  status: "Released" | "In Development" | "Coming Soon";
  technologies: string[];
  href: string;
  githubHref: string;
  icon: React.ComponentType<{ className?: string }>;
}

const projects: Project[] = [
  {
    id: "aishare-grabber",
    name: "AIShare Grabber",
    description: "An AI-powered desktop sharing analysis platform designed to process, tag, and analyze collaborative data flows in real-time.",
    status: "Released",
    technologies: ["Electron", "Rust", "ONNX", "YOLO"],
    href: "/AIShare-Grabber",
    githubHref: "https://github.com",
    icon: Share2,
  },
  {
    id: "ai-cad",
    name: "AI CAD Platform",
    description: "An intelligent computer-aided design suite leveraging neural models to automate 3D modeling operations and predict draft geometries.",
    status: "In Development",
    technologies: ["OpenCascade", "Three.js", "Rust", "WebGPU"],
    href: "/ai-cad",
    githubHref: "https://github.com",
    icon: Box,
  },
  {
    id: "openscad-generator",
    name: "OpenSCAD AI Generator",
    description: "A generative AI modeling engine that transforms natural language descriptions into fully parameterizable OpenSCAD functional code.",
    status: "Coming Soon",
    technologies: ["LLM", "AI Agents", "TypeScript", "Python"],
    href: "/openscad",
    githubHref: "https://github.com",
    icon: Layers,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 100, damping: 15 },
  },
};

export default function FeaturedProjects() {
  const getStatusColor = (status: Project["status"]) => {
    switch (status) {
      case "Released":
        return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
      case "In Development":
        return "bg-amber-500/10 text-amber-500 border-amber-500/20";
      case "Coming Soon":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
    }
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-background">
      {/* Background decoration */}
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[300px] h-[300px] bg-accent/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-primary">
            Featured Systems
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground font-sans">
            Our Core AI Engineering Projects
          </h3>
          <p className="text-base text-text-secondary leading-relaxed">
            Discover our flagship open-source desktop software, computer vision platforms, and parametric CAD engineering systems.
          </p>
        </div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {projects.map((project) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.id}
                variants={cardVariants}
                className="group relative rounded-2xl glass p-6 md:p-8 flex flex-col justify-between hover:border-primary/30 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5 hover:translate-y-[-4px]"
              >
                {/* Glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-accent/0 to-primary/5 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300 pointer-events-none" />

                <div>
                  {/* Top Bar (Icon & Status) */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-surface border border-surface-border flex items-center justify-center text-primary group-hover:text-white group-hover:bg-gradient-to-tr group-hover:from-primary group-hover:to-accent transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span
                      className={`text-xs px-2.5 py-1 rounded-full border font-medium ${getStatusColor(
                        project.status
                      )}`}
                    >
                      {project.status}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h4 className="text-xl font-bold text-foreground mb-3 font-sans group-hover:text-primary transition-colors">
                    {project.name}
                  </h4>
                  <p className="text-sm text-text-secondary leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                {/* Technology Badges & Links */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] px-2 py-0.5 rounded bg-surface border border-surface-border text-text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-surface-border/50">
                    <Link
                      href={project.href}
                      className="inline-flex items-center text-sm font-semibold text-foreground group-hover:text-primary transition-colors"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </Link>

                    <a
                      href={project.githubHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-text-secondary hover:text-foreground transition-colors p-1"
                      aria-label={`${project.name} on GitHub`}
                    >
                      <GithubIcon className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
