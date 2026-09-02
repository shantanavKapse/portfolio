'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { fadeInUp, sectionStagger } from '@/lib/animations';

const experiences = [
    {
        title: 'Independent Consultant',
        company: 'Self-Employed',
        period: 'Jan 2026 – Present',
        description: 'Architecting custom web applications, AI-powered solutions, and highly-scalable backend systems for global clients.',
        current: true,
    },
    {
        title: 'Senior Backend Engineer',
        company: 'Turing',
        period: 'June 2025 – Nov 2025',
        description: 'Engineered high-throughput backend architectures and collaborated with distributed teams to deliver scalable solutions for global enterprise clients.',
        current: false,
    },
    {
        title: 'Senior Backend Engineer',
        company: 'Worth Technologies',
        period: 'Aug 2023 – Nov 2025',
        description: 'Spearheading the development of scalable microservices and resilient APIs. Driving architectural decisions to improve system performance and maintainability.',
        current: false,
    },
    {
        title: 'Backend Engineer',
        company: 'Odanta',
        period: 'Feb 2022 – April 2023',
        description: 'Architected the core platform infrastructure using Django. Designed and implemented high-performance REST APIs to support rapid user scaling.',
        current: false,
    },
    {
        title: 'Freelance Developer',
        company: 'Fiverr',
        period: '2020 – 2022',
        description: 'Delivered full-stack web development and backend solutions to clients globally, establishing a strong foundation in end-to-end project delivery.',
        current: false,
    },
];

function TimelineNode({
    exp,
}: {
    exp: (typeof experiences)[0];
}) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: '-60px' });

    return (
        <motion.div
            ref={ref}
            className={`timeline-node ${exp.current ? 'current' : ''}`}
            initial={{ opacity: 0, x: -16 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
            transition={{
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
            }}
        >
            <div className="glass-card p-5 md:p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5 flex-wrap">
                        <h3 className="font-display text-[15px] font-semibold text-white">
                            {exp.title}
                        </h3>
                        {exp.current && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-medium uppercase tracking-wider rounded-full">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 status-pulse" />
                                Current
                            </span>
                        )}
                    </div>
                    <span className="text-[11px] text-slate-500 font-mono">
                        {exp.period}
                    </span>
                </div>
                <p className="text-sm font-medium text-slate-300 mb-2">
                    {exp.company}
                </p>
                <p className="text-sm text-slate-400 leading-relaxed">
                    {exp.description}
                </p>
            </div>
        </motion.div>
    );
}

export default function Experience() {
    return (
        <section
            id="experience"
            className="section-darker relative py-24 md:py-32 px-6 md:px-10"
        >
            <div className="ambient-glow bg-violet-500/6 w-[500px] h-[500px] -bottom-40 -left-40" />

            <div className="max-w-3xl mx-auto relative z-10">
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
                        Career Path
                    </motion.p>
                    <motion.h2
                        variants={fadeInUp}
                        className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white"
                    >
                        Experience
                    </motion.h2>
                </motion.div>

                <div className="relative">
                    {/* Vertical line */}
                    <div className="absolute left-[3px] top-0 bottom-0 w-px bg-white/[0.06]" />

                    <div className="space-y-4">
                        {experiences.map((exp, index) => (
                            <TimelineNode key={index} exp={exp} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
