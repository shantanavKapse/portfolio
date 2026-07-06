'use client';

import { motion } from 'framer-motion';
import { Server, Brain, Layers } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/lib/animations';

const services = [
    {
        icon: Server,
        title: 'Backend Engineering',
        description: 'High-performance APIs & Microservices built with FastAPI, Django, and Node.',
    },
    {
        icon: Brain,
        title: 'AI & LLM Integration',
        description: 'RAG pipelines, Conversational AI, and Automation agents tailored for scale.',
    },
    {
        icon: Layers,
        title: 'Full-Stack Development',
        description: 'End-to-end applications ensuring seamless integration from database to UI.',
    },
];

export default function Services() {
    return (
        <section className="py-24 md:py-32 px-6 relative bg-background overflow-hidden" id="services">
            {/* Subtle background decoration */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.1] to-transparent" />
            <div className="absolute -top-[300px] left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary/[0.03] rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-5xl mx-auto relative z-10">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                    variants={staggerContainer}
                    className="mb-16 md:mb-24 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-8"
                >
                    <div className="max-w-2xl">
                        <motion.h2
                            variants={fadeInUp}
                            className="text-4xl md:text-6xl font-semibold mb-6 text-gradient tracking-tighter"
                        >
                            Capabilities.
                        </motion.h2>
                        <motion.p
                            variants={fadeInUp}
                            className="text-muted text-lg leading-relaxed font-light"
                        >
                            Specialized expertise in building scalable, production-ready systems with a focus on simplicity, precision, and performance.
                        </motion.p>
                    </div>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                    variants={staggerContainer}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
                >
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <motion.div
                                key={index}
                                variants={fadeInUp}
                                className={`glass-card p-8 md:p-10 relative group overflow-hidden transition-all duration-500 hover:-translate-y-2 h-full flex flex-col ${index === 0 ? "md:col-span-2 lg:col-span-1" : "md:col-span-1"}`}
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                                
                                <div className="relative z-10 flex flex-col flex-grow">
                                    <div className="mb-8 inline-flex p-4 rounded-2xl bg-white/[0.03] border border-white/[0.05] group-hover:border-white/[0.1] group-hover:bg-white/[0.05] transition-all duration-300 w-fit">
                                        <Icon className="w-6 h-6 text-white" strokeWidth={1.5} />
                                    </div>
                                    <h3 className="text-xl md:text-2xl font-medium mb-4 text-foreground tracking-tight group-hover:text-white transition-colors">
                                        {service.title}
                                    </h3>
                                    <p className="text-muted leading-relaxed font-light group-hover:text-zinc-300 transition-colors flex-grow">
                                        {service.description}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
