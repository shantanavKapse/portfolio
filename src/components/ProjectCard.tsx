'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Project } from '@/types';
import { fadeInUp } from '@/lib/animations';
import Link from 'next/link';

interface ProjectCardProps {
    project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
    return (
        <Link href={`/projects/${project.slug}`} className="block group h-full">
            <motion.div
                variants={fadeInUp}
                className="glass-card h-full p-8 md:p-10 flex flex-col gap-6 items-start transition-all duration-300 relative overflow-hidden hover:-translate-y-2"
            >
                {/* Subtle hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 to-transparent group-hover:from-white/[0.02] transition-colors duration-500 pointer-events-none" />
                
                <div className="w-full relative z-10 flex flex-col flex-grow">
                    <p className="text-xs text-white/50 font-medium uppercase tracking-widest mb-4">
                        {project.category}
                    </p>
                    <h3 className="text-2xl md:text-3xl font-medium text-foreground tracking-tight mb-4 group-hover:text-white transition-colors">
                        {project.title}
                    </h3>
                    
                    <p className="text-muted leading-relaxed font-light mb-8 text-base md:text-lg group-hover:text-zinc-300 transition-colors flex-grow">
                        {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-8">
                        {project.techStack.map((tech, index) => (
                            <span
                                key={index}
                                className="px-3 py-1 bg-white/[0.03] border border-white/[0.05] rounded-full text-xs text-zinc-400 font-medium tracking-wide"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                    
                    <div className="flex items-center gap-2 text-white/80 font-medium group-hover:gap-4 transition-all duration-300 mt-auto">
                        <span className="text-sm uppercase tracking-widest">Case Study</span>
                        <ArrowRight className="w-4 h-4" />
                    </div>
                </div>
            </motion.div>
        </Link>
    );
}
