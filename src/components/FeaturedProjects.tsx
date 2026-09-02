'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Github, ExternalLink } from 'lucide-react';
import { projects } from '@/data/projects';
import { fadeInUp, sectionStagger } from '@/lib/animations';
import Link from 'next/link';

function ProjectCard({
    project,
    index,
}: {
    project: (typeof projects)[0];
    index: number;
}) {
    return (
        <motion.div
            variants={fadeInUp}
            className="glass-card overflow-hidden group flex flex-col justify-between"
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

            {/* Card Body */}
            <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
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
                        Production-grade backend architectures, distributed systems, and generative AI applications.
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
