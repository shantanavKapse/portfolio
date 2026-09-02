'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Github, ExternalLink } from 'lucide-react';
import { projects } from '@/data/projects';
import { fadeInUp, sectionStagger } from '@/lib/animations';
import Link from 'next/link';

const architectureDiagrams: Record<string, string> = {
    'rag-knowledge-retrieval-system': `
  ┌──────────┐     ┌──────────┐     ┌───────────────┐
  │  Client  │────▶│  FastAPI  │────▶│  QDrant (VDB) │
  └──────────┘     └────┬─────┘     └───────────────┘
                        │
                   ┌────▼─────┐
                   │LangChain │
                   └────┬─────┘
                        │
              ┌─────────▼──────────┐
              │ HuggingFace Embed  │
              └─────────┬──────────┘
                        │
                   ┌────▼─────┐
                   │   LLM    │──▶ Response + Citations
                   └──────────┘`,
    'high-scale-ecommerce-microservices': `
  ┌──────────┐     ┌──────────┐     ┌──────────────┐
  │  Client  │────▶│  Nginx   │────▶│  Django API  │
  └──────────┘     └──────────┘     └──────┬───────┘
                                          │
                        ┌─────────────────▼────────┐
                        │     Apache Kafka          │
                        │  (Event Serialization)    │
                        └────┬──────────┬───────────┘
                             │          │
                    ┌────────▼──┐  ┌────▼──────────┐
                    │ Inventory │  │ Order Service  │
                    │  Service  │  │  (CQRS+ES)    │
                    └────┬──────┘  └────┬──────────┘
                         │              │
                    ┌────▼──────────────▼───┐
                    │  PostgreSQL + Redis   │
                    └──────────────────────┘`,
    'unistay-management-suite': `
  ┌───────────────────────────────────┐
  │        Electron.js Shell          │
  │  ┌─────────────┐  ┌───────────┐  │
  │  │  React UI   │  │  SQLite   │  │
  │  │ (TypeScript) │  │ (Local)   │  │
  │  └──────┬──────┘  └─────┬─────┘  │
  │         │               │         │
  │  ┌──────▼───────────────▼─────┐  │
  │  │    CRDT Sync Engine        │  │
  │  │  (Conflict Resolution)     │  │
  │  └────────────┬───────────────┘  │
  └───────────────│──────────────────┘
                  │ background sync
           ┌──────▼──────┐
           │ Express API │
           └─────────────┘`,
    'realtime-fraud-detection-engine': `
  ┌────────────┐     ┌──────────────┐
  │ Transaction│────▶│  Kafka Stream│
  │   Source   │     └──────┬───────┘
  └────────────┘            │
                    ┌───────▼────────┐
                    │ Feature Engine │
                    │ (Vectorized)   │
                    └───────┬────────┘
                            │
                ┌───────────▼───────────┐
                │  Ensemble Inference   │
                │  XGBoost + RF         │
                │  (sub-100ms latency)  │
                └───────────┬───────────┘
                            │
                  ┌─────────▼─────────┐
                  │  Score + Decision  │──▶ Accept / Flag
                  └───────────────────┘`,
};

function ProjectCard({
    project,
    index,
}: {
    project: (typeof projects)[0];
    index: number;
}) {
    const [mode, setMode] = useState<'product' | 'architecture'>('product');

    return (
        <motion.div
            variants={fadeInUp}
            className="glass-card overflow-hidden group"
        >
            {/* Card Header */}
            <div className="px-6 py-4 border-b border-white/[0.06] flex items-center justify-between">
                <div className="flex items-center gap-3 min-w-0">
                    <span className="text-xs font-mono text-slate-500/70">
                        {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display text-[15px] font-semibold text-white truncate">
                        {project.title}
                    </h3>
                </div>
                <span className="tag shrink-0 font-mono text-[10px] uppercase tracking-wider">
                    {project.category}
                </span>
            </div>

            {/* Mode Toggle */}
            <div className="px-6 py-2.5 border-b border-white/[0.06] flex gap-1">
                <button
                    onClick={() => setMode('product')}
                    className={`px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-wide rounded-lg transition-all ${
                        mode === 'product'
                            ? 'bg-white/[0.08] text-white'
                            : 'text-slate-500 hover:text-slate-300 hover:bg-white/[0.03]'
                    }`}
                >
                    Product
                </button>
                <button
                    onClick={() => setMode('architecture')}
                    className={`px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-wide rounded-lg transition-all ${
                        mode === 'architecture'
                            ? 'bg-white/[0.08] text-white'
                            : 'text-slate-500 hover:text-slate-300 hover:bg-white/[0.03]'
                    }`}
                >
                    Architecture
                </button>
            </div>

            {/* Card Body */}
            <div className="px-6 py-6 min-h-[280px]">
                <AnimatePresence mode="wait">
                    {mode === 'product' ? (
                        <motion.div
                            key="product"
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.2 }}
                        >
                            <p className="text-sm text-slate-400 leading-relaxed mb-5">
                                {project.summary}
                            </p>

                            {project.outcomes[0] && (
                                <div className="mb-5 px-4 py-3 bg-emerald-500/[0.06] border border-emerald-500/10 rounded-xl">
                                    <p className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider mb-1">
                                        Key Outcome
                                    </p>
                                    <p className="text-[13px] text-slate-300 leading-relaxed">
                                        {project.outcomes[0]}
                                    </p>
                                </div>
                            )}

                            <div className="flex flex-wrap gap-1.5 mb-5">
                                {project.techStack.map((tech, i) => (
                                    <span key={i} className="tag font-mono text-[10px]">
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="flex items-center gap-4 pt-4 border-t border-white/[0.06]">
                                <Link
                                    href={`/projects/${project.slug}`}
                                    className="inline-flex items-center gap-2 text-[13px] font-medium text-slate-400 hover:text-emerald-400 transition-colors"
                                >
                                    View Case Study
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                                {project.githubUrl && (
                                    <a
                                        href={project.githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-[13px] text-slate-500 hover:text-slate-300 transition-colors"
                                    >
                                        <Github className="w-3.5 h-3.5" />
                                        Source
                                        <ExternalLink className="w-3 h-3 opacity-50" />
                                    </a>
                                )}
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="architecture"
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.2 }}
                        >
                            <pre className="text-[10px] md:text-[11px] font-mono text-emerald-400/60 leading-relaxed overflow-x-auto whitespace-pre mb-5">
                                {architectureDiagrams[project.slug] || '  [diagram not available]'}
                            </pre>

                            <div className="pt-4 border-t border-white/[0.06]">
                                <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-2">
                                    Solution
                                </p>
                                <p className="text-[13px] text-slate-400 leading-relaxed">
                                    {project.solution}
                                </p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}

export default function FeaturedProjects() {
    return (
        <section id="projects" className="section-dark relative py-24 md:py-32 px-6 md:px-10">
            {/* Ambient glow */}
            <div className="ambient-glow bg-blue-500/8 w-[600px] h-[600px] top-0 right-0" />

            <div className="max-w-6xl mx-auto relative z-10">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={sectionStagger}
                    className="mb-14 md:mb-16"
                >
                    <motion.p
                        variants={fadeInUp}
                        className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-400/70 mb-3"
                    >
                        Selected Work
                    </motion.p>
                    <motion.h2
                        variants={fadeInUp}
                        className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white mb-3"
                    >
                        Projects
                    </motion.h2>
                    <motion.p
                        variants={fadeInUp}
                        className="text-[15px] text-slate-400 max-w-lg leading-relaxed"
                    >
                        Backend systems and AI-powered applications. Toggle between product overview and architecture view.
                    </motion.p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                    variants={sectionStagger}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-5"
                >
                    {projects.map((project, index) => (
                        <ProjectCard key={project.slug} project={project} index={index} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
