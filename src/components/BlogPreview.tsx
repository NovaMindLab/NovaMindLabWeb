"use client";

import Link from "next/link";
import { ArrowRight, Calendar, User, Clock } from "lucide-react";
import { motion } from "framer-motion";

interface Article {
  title: string;
  excerpt: string;
  date: string;
  author: string;
  readTime: string;
  tags: string[];
}

const articles: Article[] = [
  {
    title: "Building Rust Native Modules for Electron Desktop Apps",
    excerpt: "Learn how we leverage Node-API and Neon to execute low-latency multi-threaded Rust code directly inside an Electron desktop app.",
    date: "June 25, 2026",
    author: "Elena Rostova",
    readTime: "8 min read",
    tags: ["Rust", "Electron", "Desktop Engineering"],
  },
  {
    title: "Integrating OpenCascade inside WebGPU Viewports",
    excerpt: "An deep dive into compiling OpenCascade C++ CAD kernels to WebAssembly and rendering interactive geometries via WebGPU.",
    date: "May 18, 2026",
    author: "Marc Chen",
    readTime: "12 min read",
    tags: ["OpenCascade", "Three.js", "WebGPU"],
  },
  {
    title: "Local Real-time Object Detection with YOLOv8 in Electron",
    excerpt: "How to package custom quantized ONNX models directly into Electron applications for private, low-latency, zero-cloud object detection.",
    date: "April 02, 2026",
    author: "Sarah Jenkins",
    readTime: "10 min read",
    tags: ["AI", "Computer Vision", "YOLO"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 100, damping: 15 },
  },
};

export default function BlogPreview() {
  return (
    <section id="blog" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-accent/5 blur-[90px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-primary">
            Latest Articles
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground font-sans">
            Insights from Our Research
          </h3>
          <p className="text-base text-text-secondary">
            Read technical articles written by our engineering team covering CAD kernels, electron development, and localized machine learning models.
          </p>
        </div>

        {/* Articles Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {articles.map((art) => (
            <motion.article
              key={art.title}
              variants={cardVariants}
              className="group flex flex-col justify-between rounded-2xl glass p-6 md:p-8 hover:border-primary/20 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5"
            >
              <div>
                {/* Meta details */}
                <div className="flex flex-wrap items-center gap-3 text-xs text-text-secondary mb-4">
                  <span className="flex items-center">
                    <Calendar className="w-3.5 h-3.5 mr-1" />
                    {art.date}
                  </span>
                  <span className="flex items-center">
                    <Clock className="w-3.5 h-3.5 mr-1" />
                    {art.readTime}
                  </span>
                </div>

                {/* Title */}
                <h4 className="text-lg font-bold text-foreground mb-3 font-sans group-hover:text-primary transition-colors leading-snug">
                  {art.title}
                </h4>

                {/* Excerpt */}
                <p className="text-sm text-text-secondary leading-relaxed mb-6">
                  {art.excerpt}
                </p>
              </div>

              <div>
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {art.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] px-2 py-0.5 rounded bg-surface border border-surface-border text-text-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Footer (Author & Read Link) */}
                <div className="flex items-center justify-between pt-4 border-t border-surface-border/50">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 rounded-full bg-surface-border flex items-center justify-center text-[10px] font-bold text-foreground uppercase border border-surface-border">
                      {art.author.charAt(0)}
                    </div>
                    <span className="text-xs text-foreground font-medium">{art.author}</span>
                  </div>

                  <Link
                    href="#blog"
                    className="inline-flex items-center text-xs font-semibold text-text-secondary group-hover:text-primary transition-colors"
                  >
                    Read Post
                    <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
