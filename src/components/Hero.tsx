'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Sparkles } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export default function Hero() {
    const scrollToProjects = () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    };

    const scrollToContact = () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
            {/* Animated background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/10 to-cyan-500/20 pointer-events-none" />

            {/* Animated circles */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

            {/* Grid pattern overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)] opacity-20" />

            <motion.div
                className="max-w-5xl mx-auto text-center relative z-10"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
            >
                <motion.div variants={fadeInUp} className="mb-6">
                    <span className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-sm font-medium mb-6 backdrop-blur-sm">
                        <Sparkles className="w-4 h-4" />
                        Available for Freelance Projects
                    </span>
                </motion.div>

                <motion.h1
                    variants={fadeInUp}
                    className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent leading-tight"
                >
                    Building Scalable Backends & AI-Powered Solutions
                </motion.h1>

                <motion.p
                    variants={fadeInUp}
                    className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto"
                >
                    <span className="font-semibold text-white">Shantanav Kapse</span> | Backend Software Engineer
                </motion.p>

                <motion.div
                    variants={fadeInUp}
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                >
                    <button
                        onClick={scrollToProjects}
                        className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-lg font-semibold transition-all duration-300 flex items-center gap-2 shadow-lg shadow-blue-600/50 hover:shadow-blue-600/70 hover:scale-105"
                    >
                        View Case Studies
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>

                    <button
                        onClick={scrollToContact}
                        className="group px-8 py-4 bg-slate-800/50 hover:bg-slate-700/50 backdrop-blur-sm text-white rounded-lg font-semibold transition-all duration-300 flex items-center gap-2 border border-slate-700 hover:border-blue-500/50 hover:scale-105"
                    >
                        <Calendar className="w-5 h-5" />
                        Book a Consultation
                    </button>
                </motion.div>

                {/* Stats or highlights */}
                <motion.div
                    variants={fadeInUp}
                    className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto"
                >
                    <div className="text-center">
                        <div className="text-3xl font-bold text-blue-400">2+</div>
                        <div className="text-sm text-slate-400 mt-1">Years Experience</div>
                    </div>
                    <div className="text-center">
                        <div className="text-3xl font-bold text-cyan-400">30+</div>
                        <div className="text-sm text-slate-400 mt-1">Projects Delivered</div>
                    </div>
                    <div className="text-center">
                        <div className="text-3xl font-bold text-green-400">99%</div>
                        <div className="text-sm text-slate-400 mt-1">Client Satisfaction</div>
                    </div>
                </motion.div>

                {/* Scroll indicator */}
                <motion.div
                    variants={fadeInUp}
                    className="mt-20"
                >
                    <div className="flex flex-col items-center gap-2 text-slate-400">
                        <span className="text-sm">Scroll to explore</span>
                        <motion.div
                            animate={{ y: [0, 8, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="w-6 h-10 border-2 border-slate-600 rounded-full flex items-start justify-center p-2"
                        >
                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                        </motion.div>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
}
