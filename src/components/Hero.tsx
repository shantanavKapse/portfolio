'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export default function Hero() {

    const scrollToProjects = () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    };

    const scrollToContact = () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section 
            className="min-h-screen flex flex-col justify-center px-6 pt-32 pb-20 relative overflow-hidden bg-transparent"
        >

            <motion.div
                className="max-w-4xl mx-auto w-full relative z-10 flex-grow flex flex-col justify-center items-center text-center -mt-[15px]"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
            >
                <motion.div variants={fadeInUp} className="mb-8">
                    <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/[0.03] border border-white/[0.08] rounded-full text-zinc-300 text-sm font-medium backdrop-blur-md shadow-[0_2px_20px_rgba(255,255,255,0.02)]">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        Available to collaborate
                    </span>
                </motion.div>

                <motion.h1
                    variants={fadeInUp}
                    className="text-5xl md:text-7xl lg:text-8xl font-semibold mb-8 tracking-tighter text-gradient"
                >
                    Full-Stack <br/> AI Engineer.
                </motion.h1>

                <motion.p
                    variants={fadeInUp}
                    className="text-lg md:text-xl text-muted mb-12 max-w-2xl font-light leading-relaxed"
                >
                    Architecting robust, highly-available backend systems and enterprise-grade AI solutions. Focused on driving business value through scalable, performant engineering.
                </motion.p>

                <motion.div
                    variants={fadeInUp}
                    className="flex flex-col sm:flex-row gap-5 items-center justify-center w-full"
                >
                    <button
                        onClick={scrollToProjects}
                        className="group w-full sm:w-auto px-8 py-4 bg-white text-black hover:scale-105 rounded-full font-medium transition-all duration-300 flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(255,255,255,0.15)]"
                    >
                        View Case Studies
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>

                    <button
                        onClick={scrollToContact}
                        className="group w-full sm:w-auto px-8 py-4 bg-white/[0.03] hover:bg-white/[0.08] text-foreground border border-white/10 rounded-full font-medium transition-all duration-300 flex items-center justify-center gap-3 backdrop-blur-sm"
                    >
                        Book a Consultation
                    </button>
                </motion.div>
            </motion.div>
        </section>
    );
}
