"use client";

import Link from "next/link";
import { ArrowLeft, Cpu, Layers, Sparkles, Terminal } from "lucide-react";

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
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function OpenSCADGeneratorPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background relative overflow-hidden py-16 grid-bg">
        {/* Glow Decor */}
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
          {/* Back Button */}
          <Link
            href="/"
            className="inline-flex items-center text-sm font-semibold text-text-secondary hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Dashboard
          </Link>

          {/* Project Header */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white shadow-lg">
                  <Layers className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="text-3xl font-extrabold text-foreground tracking-tight font-sans">
                    OpenSCAD AI Generator
                  </h1>
                  <p className="text-sm text-text-secondary font-mono">v0.1.0-concept</p>
                </div>
              </div>
              <span className="self-start sm:self-center text-xs px-3 py-1.5 rounded-full border bg-blue-500/10 text-blue-500 border-blue-500/20 font-semibold uppercase tracking-wider">
                Coming Soon
              </span>
            </div>
            <p className="text-lg text-text-secondary leading-relaxed">
              A generative AI modeling engine that transforms natural language prompts into clean, parameterizable OpenSCAD code. Unlike static polygon models (OBJ, STL) produced by standard image-to-3D pipelines, our engine generates structured, programmatic geometry representations that users can tweak, modify, and adjust mathematically.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2.5 rounded-lg bg-surface border border-surface-border text-foreground hover:bg-surface-border/50 text-sm font-semibold transition-all"
              >
                <GithubIcon className="w-4 h-4 mr-2" />
                GitHub Repository
              </a>
            </div>
          </div>

          {/* Core Features Grid */}
          <div className="space-y-6 pt-6 border-t border-surface-border">
            <h2 className="text-xl font-bold text-foreground font-sans">Future Features & Vision</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass rounded-xl p-6 space-y-3">
                <div className="p-2.5 rounded-lg bg-primary/10 text-primary w-fit border border-primary/20">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-foreground">Natural Language CAD</h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Synthesize complex mathematical mechanical assemblies by describing your engineering constraints and requirements in natural English.
                </p>
              </div>

              <div className="glass rounded-xl p-6 space-y-3">
                <div className="p-2.5 rounded-lg bg-accent/10 text-accent w-fit border border-accent/20">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-foreground">Parametric Code</h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Generates standard OpenSCAD code containing variables, modules, and CSG equations, permitting clean and logical downstream editing.
                </p>
              </div>

              <div className="glass rounded-xl p-6 space-y-3">
                <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-500 w-fit border border-emerald-500/20">
                  <Cpu className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-foreground">Self-Correcting Loops</h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Local compiler links feed geometry outputs back to parsing agents, correcting parsing errors and invalid code loops automatically.
                </p>
              </div>
            </div>
          </div>

          {/* Conceptual Usage */}
          <div className="space-y-6 pt-6 border-t border-surface-border">
            <h2 className="text-xl font-bold text-foreground font-sans flex items-center">
              <Terminal className="w-5 h-5 mr-2 text-primary" />
              Proposed Script Usage
            </h2>
            <div className="glass rounded-xl p-6 bg-surface/30 font-mono text-xs text-foreground overflow-x-auto space-y-2 border-surface-border">
              <p className="text-text-secondary"># Clone the parametric generator repo</p>
              <p className="text-primary">git clone https://github.com/novamindlab/openscad-generator.git</p>
              <p className="text-text-secondary mt-4"># Run generating model in local CLI environment</p>
              <p className="text-primary">cd openscad-generator && python -m generator.cli --prompt "M3 screw cap bolt with 15mm thread length"</p>
              <p className="text-text-secondary mt-4"># Outputs compiled parameterizable scad model code file:</p>
              <p className="text-emerald-500">Output saved: ./outputs/screw_cap_m3_15mm.scad</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
