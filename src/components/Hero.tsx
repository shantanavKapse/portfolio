'use client';

import { motion, useMotionValue, useMotionTemplate } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export default function Hero() {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = ({ clientX, clientY, currentTarget }: React.MouseEvent) => {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    };

    const scrollToProjects = () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    };

    const scrollToContact = () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section 
            className="min-h-screen flex flex-col justify-center px-6 pt-32 pb-20 relative overflow-hidden bg-background"
            onMouseMove={handleMouseMove}
        >
            {/* Background Layer */}
            <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
            <div className="noise-overlay absolute inset-0 z-0" />
            
            {/* Main Screen Background Animation */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Floating Orbs - More Subtle */}
                <div className="absolute top-[10%] left-[20%] w-[40%] h-[40%] rounded-full bg-primary/[0.03] blur-[100px] bg-shape1" />
                <div className="absolute bottom-[10%] right-[20%] w-[40%] h-[40%] rounded-full bg-white/[0.02] blur-[120px] bg-shape2" />
                
                {/* Interactive Spotlight Overlay */}
                <motion.div
                    className="absolute inset-0 z-0 opacity-40 mix-blend-screen"
                    style={{
                        background: useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(255,255,255,0.08), transparent 40%)`
                    }}
                />
            </div>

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
