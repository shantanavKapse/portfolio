'use client';

import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/lib/animations';

const experiences = [
    {
        title: 'Freelance Developer',
        company: 'Self-Employed',
        period: 'Jan 2026 - Present',
        description: 'Building custom web applications, AI-powered solutions, and backend systems for clients worldwide.',
        current: true,
    },
    {
        title: 'Backend Developer',
        company: 'Turing',
        period: 'June 2025 - Nov 2025',
        description: 'Worked on backend development projects for international clients through Turing\'s platform.',
        current: false,
    },
    {
        title: 'Backend Developer',
        company: 'Worth Technologies',
        period: 'Jan 2024 - Present',
        description: 'Full-time backend developer building scalable APIs and microservices. Previously interned from Aug 2023 to Dec 2023.',
        current: false,
    },
    {
        title: 'Backend Developer',
        company: 'Odanta',
        period: 'Feb 2022 - April 2023',
        description: 'Built the platform using Django, developing high-performance APIs and backend infrastructure.',
        current: false,
    },
    {
        title: 'Freelance Developer',
        company: 'Fiverr',
        period: '2020 - 2022',
        description: 'Started freelancing career on Fiverr, delivering web development and backend solutions to clients globally.',
        current: false,
    },
];

export default function Experience() {
    return (
        <section className="py-20 px-6" id="experience">
            <div className="max-w-5xl mx-auto">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                    variants={staggerContainer}
                    className="text-center mb-16"
                >
                    <motion.h2
                        variants={fadeInUp}
                        className="text-4xl md:text-5xl font-bold mb-4 text-white"
                    >
                        Experience
                    </motion.h2>
                    <motion.p
                        variants={fadeInUp}
                        className="text-slate-400 text-lg"
                    >
                        Professional journey in software development
                    </motion.p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                    variants={staggerContainer}
                    className="space-y-8"
                >
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            variants={fadeInUp}
                            className="relative pl-8 pb-8 border-l-2 border-slate-700 last:pb-0"
                        >
                            {/* Timeline dot */}
                            <div className="absolute -left-[9px] top-0 w-4 h-4 bg-blue-500 rounded-full border-4 border-slate-900" />

                            {exp.current && (
                                <div className="absolute -left-[9px] top-0 w-4 h-4 bg-blue-500 rounded-full animate-ping" />
                            )}

                            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-blue-500/50 transition-all duration-300">
                                <div className="flex items-start justify-between mb-2 flex-wrap gap-2">
                                    <div className="flex items-center gap-2">
                                        <Briefcase className="w-5 h-5 text-blue-400 flex-shrink-0" />
                                        <div>
                                            <h3 className="text-xl font-semibold text-white">
                                                {exp.title}
                                            </h3>
                                            <p className="text-cyan-400 text-sm font-medium">
                                                {exp.company}
                                            </p>
                                        </div>
                                    </div>
                                    {exp.current && (
                                        <span className="px-2 py-1 bg-green-500/10 text-green-400 text-xs font-medium rounded-full border border-green-500/20">
                                            Current
                                        </span>
                                    )}
                                </div>

                                <div className="flex items-center gap-2 text-slate-400 mb-4">
                                    <Calendar className="w-4 h-4" />
                                    <span className="text-sm">{exp.period}</span>
                                </div>

                                <p className="text-slate-300 leading-relaxed">
                                    {exp.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
