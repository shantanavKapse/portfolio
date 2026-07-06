'use client';

import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/lib/animations';

const experiences = [
    {
        title: 'Independent Consultant',
        company: 'Self-Employed',
        period: 'Jan 2026 - Present',
        description: 'Architecting custom web applications, AI-powered solutions, and highly-scalable backend systems for global clients.',
        current: true,
    },
    {
        title: 'Senior Backend Engineer',
        company: 'Turing',
        period: 'June 2025 - Nov 2025',
        description: 'Engineered high-throughput backend architectures and collaborated with distributed teams to deliver scalable solutions for global enterprise clients.',
        current: false,
    },
    {
        title: 'Senior Backend Engineer',
        company: 'Worth Technologies',
        period: 'Aug 2023 - Nov 2025',
        description: 'Spearheading the development of scalable microservices and resilient APIs. Driving architectural decisions to improve system performance and maintainability.',
        current: false,
    },
    {
        title: 'Backend Engineer',
        company: 'Odanta',
        period: 'Feb 2022 - April 2023',
        description: 'Architected the core platform infrastructure using Django. Designed and implemented high-performance REST APIs to support rapid user scaling.',
        current: false,
    },
    {
        title: 'Freelance Developer',
        company: 'Fiverr',
        period: '2020 - 2022',
        description: 'Delivered full-stack web development and backend solutions to clients globally, establishing a strong foundation in end-to-end project delivery.',
        current: false,
    },
];

export default function Experience() {
    return (
        <section className="py-20 md:py-24 px-6 bg-background relative overflow-hidden" id="experience">
            {/* Subtle background glow */}
            <div className="absolute top-1/2 right-0 translate-x-1/3 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-4xl mx-auto relative z-10">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                    variants={staggerContainer}
                    className="mb-16 md:mb-24"
                >
                    <motion.h2
                        variants={fadeInUp}
                        className="text-4xl md:text-6xl font-semibold mb-6 text-gradient tracking-tighter"
                    >
                        Experience.
                    </motion.h2>
                    <motion.p
                        variants={fadeInUp}
                        className="text-muted text-lg max-w-xl leading-relaxed"
                    >
                        A timeline of my professional journey and roles in software development.
                    </motion.p>
                </motion.div>

                <div className="relative">
                    {/* Timeline Line */}
                    <div className="absolute left-[27px] md:left-[39px] top-4 bottom-4 w-px bg-gradient-to-b from-white/[0.02] via-white/10 to-white/[0.02]" />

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
                                className="relative pl-16 md:pl-24"
                            >
                                {/* Timeline Dot */}
                                <div className={`absolute left-[23px] md:left-[35px] top-10 w-2.5 h-2.5 rounded-full z-10 transition-all duration-300 ${exp.current ? 'bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]' : 'bg-white/10 border border-white/20'}`} />

                                <div className="glass-card p-8 md:p-10 relative group overflow-hidden transition-all duration-300 hover:-translate-y-2 flex flex-col">
                                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 to-transparent group-hover:from-white/[0.02] transition-colors duration-500 pointer-events-none" />
                                    
                                    <div className="relative z-10 flex flex-col flex-grow">
                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                                            <div className="flex flex-wrap items-center gap-3">
                                                <h3 className="text-xl md:text-2xl font-medium text-foreground tracking-tight group-hover:text-white transition-colors">
                                                    {exp.title}
                                                </h3>
                                                {exp.current && (
                                                    <span className="px-3 py-1 bg-white/[0.05] border border-white/[0.1] text-xs text-white/90 font-medium uppercase tracking-widest rounded-full">
                                                        Current
                                                    </span>
                                                )}
                                            </div>
                                            <span className="text-xs font-medium uppercase tracking-widest text-white/50 bg-white/[0.03] border border-white/[0.05] px-3 py-1.5 rounded-full w-fit">
                                                {exp.period}
                                            </span>
                                        </div>
                                        <p className="text-zinc-300 font-medium mb-4 text-lg">
                                            {exp.company}
                                        </p>
                                        <p className="text-muted leading-relaxed font-light group-hover:text-zinc-400 transition-colors flex-grow">
                                            {exp.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
