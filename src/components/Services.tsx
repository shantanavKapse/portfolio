'use client';

import { motion } from 'framer-motion';
import { Server, Brain, Layers } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/lib/animations';

const services = [
    {
        icon: Server,
        title: 'Backend Engineering',
        description: 'High-performance APIs & Microservices (FastAPI, Django).',
        gradient: 'from-blue-500/10 to-cyan-500/10',
        iconColor: 'text-blue-400',
    },
    {
        icon: Brain,
        title: 'AI & LLM Integration',
        description: 'RAG pipelines, Chatbots, and Automation agents.',
        gradient: 'from-purple-500/10 to-pink-500/10',
        iconColor: 'text-purple-400',
    },
    {
        icon: Layers,
        title: 'Full-Stack Development',
        description: 'End-to-end web & desktop apps (React, Next.js, Electron).',
        gradient: 'from-cyan-500/10 to-green-500/10',
        iconColor: 'text-cyan-400',
    },
];

export default function Services() {
    return (
        <section className="py-20 px-6 relative" id="services">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent pointer-events-none" />

            <div className="max-w-7xl mx-auto relative">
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
                        What I Do
                    </motion.h2>
                    <motion.p
                        variants={fadeInUp}
                        className="text-slate-400 text-lg max-w-2xl mx-auto"
                    >
                        Specialized expertise in building scalable, production-ready systems
                    </motion.p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                    variants={staggerContainer}
                    className="grid md:grid-cols-3 gap-8"
                >
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <motion.div
                                key={index}
                                variants={fadeInUp}
                                whileHover={{ y: -8, transition: { duration: 0.2, ease: 'easeOut' } }}
                                className={`relative bg-gradient-to-br ${service.gradient} backdrop-blur-sm border border-slate-700 rounded-xl p-8 hover:border-blue-500/50 transition-colors duration-300 group overflow-hidden`}
                            >
                                {/* Hover glow effect */}
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-cyan-500/0 group-hover:from-blue-500/10 group-hover:to-cyan-500/10 transition-all duration-300" />

                                <div className="relative z-10">
                                    <div className={`w-14 h-14 bg-slate-800/50 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-200`}>
                                        <Icon className={`w-7 h-7 ${service.iconColor}`} />
                                    </div>
                                    <h3 className="text-xl font-semibold mb-3 text-white">
                                        {service.title}
                                    </h3>
                                    <p className="text-slate-400 leading-relaxed">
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
