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
        <Link href={`/projects/${project.slug}`}>
            <motion.div
                variants={fadeInUp}
                whileHover={{ y: -6, transition: { duration: 0.2, ease: 'easeOut' } }}
                className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 hover:border-blue-500/50 transition-colors duration-200 group cursor-pointer h-full will-change-transform"
            >
                <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-sm font-medium rounded-full border border-blue-500/20">
                        {project.category}
                    </span>
                </div>

                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-blue-400 transition-colors">
                    {project.title}
                </h3>

                <p className="text-slate-400 leading-relaxed mb-6">
                    {project.summary}
                </p>

                <div className="flex items-center gap-2 text-blue-400 font-medium group-hover:gap-3 transition-all">
                    <span>View Case Study</span>
                    <ArrowRight className="w-5 h-5" />
                </div>

                <div className="mt-6 pt-6 border-t border-slate-700">
                    <div className="flex flex-wrap gap-2">
                        {project.techStack.slice(0, 4).map((tech, index) => (
                            <span
                                key={index}
                                className="px-2 py-1 bg-slate-700/50 text-slate-300 text-xs rounded"
                            >
                                {tech}
                            </span>
                        ))}
                        {project.techStack.length > 4 && (
                            <span className="px-2 py-1 bg-slate-700/50 text-slate-300 text-xs rounded">
                                +{project.techStack.length - 4} more
                            </span>
                        )}
                    </div>
                </div>
            </motion.div>
        </Link>
    );
}
