"use client";

import { useState, useEffect } from "react";
import { GitFork, Star, Users, BookOpen, GitPullRequest, ArrowUpRight, Check } from "lucide-react";
import { motion } from "framer-motion";

interface Repo {
  name: string;
  description: string;
  stars: number;
  forks: number;
  language: string;
  langColor: string;
}

const mockRepos: Repo[] = [
  {
    name: "aishare-grabber",
    description: "AI-powered sharing analysis desktop software utilizing localized YOLO and custom OCR pipelines.",
    stars: 524,
    forks: 48,
    language: "Rust",
    langColor: "bg-orange-500",
  },
  {
    name: "ai-cad",
    description: "Core WebGPU geometric engine interface wrappers for native OpenCascade modules.",
    stars: 382,
    forks: 32,
    language: "TypeScript",
    langColor: "bg-blue-500",
  },
  {
    name: "openscad-generator",
    description: "Deep learning models fine-tuned to produce clean functional 3D CAD modeling output formats.",
    stars: 215,
    forks: 18,
    language: "Python",
    langColor: "bg-yellow-500",
  },
  {
    name: "onnx-desktop-runtime",
    description: "Ultra-fast cross-platform ONNX inference runner utilizing local CPU, GPU, and NPU engines.",
    stars: 128,
    forks: 12,
    language: "C++",
    langColor: "bg-pink-500",
  },
];

export default function GitHubDashboard() {
  const [contributionData, setContributionData] = useState<number[]>([]);

  useEffect(() => {
    // Generate mock commit counts for a 1-year contribution grid (53 weeks * 7 days = 371 blocks)
    const counts = [];
    for (let i = 0; i < 371; i++) {
      // Create random patterns, mimicking real active development
      const rand = Math.random();
      if (rand < 0.3) counts.push(0); // no commits
      else if (rand < 0.6) counts.push(Math.floor(Math.random() * 3) + 1); // 1-3 commits
      else if (rand < 0.9) counts.push(Math.floor(Math.random() * 5) + 3); // 3-7 commits
      else counts.push(Math.floor(Math.random() * 8) + 8); // 8-15 commits
    }
    setContributionData(counts);
  }, []);

  const getColorClass = (count: number) => {
    if (count === 0) return "bg-surface/50 border-surface-border";
    if (count <= 2) return "bg-primary/20 border-primary/10";
    if (count <= 5) return "bg-primary/45 border-primary/20";
    if (count <= 8) return "bg-accent/75 border-accent/40";
    return "bg-accent border-accent shadow-sm shadow-accent/50";
  };

  return (
    <section id="research" className="py-24 bg-background/50 border-t border-b border-surface-border relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-10 right-10 w-[300px] h-[300px] bg-primary/5 blur-[90px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-primary">
            Open Source Lab
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground font-sans">
            Our GitHub Activity & Dashboard
          </h3>
          <p className="text-base text-text-secondary">
            NovaMindLab is fully committed to the open-source community. Track our code contribution activity and core projects.
          </p>
        </div>

        {/* Dashboard Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Statistics Column */}
          <div className="lg:col-span-1 glass rounded-2xl p-6 md:p-8 flex flex-col justify-between">
            <div>
              {/* Profile Card */}
              <div className="flex items-center space-x-4 mb-8">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white shadow-lg">
                  <span className="text-xl font-bold">NML</span>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-foreground font-sans">NovaMindLab</h4>
                  <p className="text-xs text-text-secondary font-mono">@novamindlab</p>
                </div>
              </div>

              {/* Stats Counters */}
              <div className="grid grid-cols-3 gap-4 mb-8 py-4 border-t border-b border-surface-border">
                <div className="text-center">
                  <span className="block text-2xl font-bold text-foreground font-sans">16</span>
                  <span className="text-[10px] uppercase font-semibold tracking-wider text-text-secondary flex items-center justify-center mt-1">
                    <BookOpen className="w-3 h-3 mr-1 text-primary" />
                    Repos
                  </span>
                </div>
                <div className="text-center border-l border-r border-surface-border">
                  <span className="block text-2xl font-bold text-foreground font-sans">1.2k</span>
                  <span className="text-[10px] uppercase font-semibold tracking-wider text-text-secondary flex items-center justify-center mt-1">
                    <Star className="w-3 h-3 mr-1 text-amber-400" />
                    Stars
                  </span>
                </div>
                <div className="text-center">
                  <span className="block text-2xl font-bold text-foreground font-sans">320</span>
                  <span className="text-[10px] uppercase font-semibold tracking-wider text-text-secondary flex items-center justify-center mt-1">
                    <Users className="w-3 h-3 mr-1 text-accent" />
                    Followers
                  </span>
                </div>
              </div>

              {/* Lab Overview */}
              <div className="space-y-3.5 text-sm text-text-secondary">
                <p className="leading-relaxed">
                  We build native desktop modules integrating low-latency convolutional models, geometric visual tools, and CAD kernels.
                </p>
                <div className="flex items-center space-x-2 text-xs font-mono">
                  <GitPullRequest className="w-4 h-4 text-emerald-500" />
                  <span>98% PR Acceptance Rate</span>
                </div>
                <div className="flex items-center space-x-2 text-xs font-mono">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span>CI/CD Pipelines: Active</span>
                </div>
              </div>
            </div>

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 w-full inline-flex items-center justify-center px-4 py-3 rounded-xl bg-surface border border-surface-border text-foreground hover:bg-surface-border/50 text-sm font-semibold hover:border-text-secondary transition-all"
            >
              View GitHub Profile
              <ArrowUpRight className="w-4 h-4 ml-1.5" />
            </a>
          </div>

          {/* Activity Grid & Repos Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Contribution Grid */}
            <div className="glass rounded-2xl p-6 md:p-8">
              <h4 className="text-sm font-bold text-foreground uppercase tracking-wider mb-6 flex items-center">
                <span className="w-2.5 h-2.5 rounded-full bg-accent mr-2.5 animate-pulse" />
                Commit Contributions
              </h4>

              {/* Contribution Grid Visualizer */}
              <div className="overflow-x-auto pb-4">
                <div
                  className="grid grid-flow-col gap-[3px] select-none"
                  style={{ gridTemplateRows: "repeat(7, minmax(0, 1fr))" }}
                >
                  {contributionData.map((count, index) => (
                    <div
                      key={index}
                      className={`w-[9px] h-[9px] rounded-sm border-[0.5px] transition-colors duration-350 hover:scale-125 ${getColorClass(
                        count
                      )}`}
                      title={`${count} commits`}
                    />
                  ))}
                </div>
              </div>

              {/* Contribution Grid Legend */}
              <div className="flex items-center justify-between text-xs text-text-secondary mt-3">
                <span>371 days of active commits</span>
                <div className="flex items-center space-x-1">
                  <span>Less</span>
                  <div className="w-[8px] h-[8px] rounded-sm bg-surface/50 border-[0.5px] border-surface-border" />
                  <div className="w-[8px] h-[8px] rounded-sm bg-primary/20 border-[0.5px] border-primary/10" />
                  <div className="w-[8px] h-[8px] rounded-sm bg-primary/45 border-[0.5px] border-primary/20" />
                  <div className="w-[8px] h-[8px] rounded-sm bg-accent/75 border-[0.5px] border-accent/40" />
                  <div className="w-[8px] h-[8px] rounded-sm bg-accent border-[0.5px] border-accent" />
                  <span>More</span>
                </div>
              </div>
            </div>

            {/* Repositories Mini List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockRepos.map((repo) => (
                <div
                  key={repo.name}
                  className="glass rounded-xl p-5 hover:border-primary/20 hover:scale-[1.01] transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-bold text-foreground tracking-tight font-sans text-sm hover:text-primary transition-colors">
                        {repo.name}
                      </h5>
                      <span className="text-[10px] px-1.5 py-0.5 rounded border border-surface-border bg-surface/30 font-mono">
                        Public
                      </span>
                    </div>
                    <p className="text-xs text-text-secondary leading-relaxed mb-4">
                      {repo.description}
                    </p>
                  </div>

                  <div className="flex items-center space-x-4 text-xs text-text-secondary pt-3 border-t border-surface-border/50">
                    <span className="flex items-center">
                      <span className={`w-2.5 h-2.5 rounded-full ${repo.langColor} mr-1.5`} />
                      {repo.language}
                    </span>
                    <span className="flex items-center">
                      <Star className="w-3.5 h-3.5 mr-1 text-amber-400" />
                      {repo.stars}
                    </span>
                    <span className="flex items-center">
                      <GitFork className="w-3.5 h-3.5 mr-1" />
                      {repo.forks}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
