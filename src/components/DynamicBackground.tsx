'use client';

import { motion, useMotionValue, useMotionTemplate, useScroll, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function DynamicBackground() {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const { scrollY } = useScroll();
    
    // To prevent hydration mismatch with client-side window
    const [mounted, setMounted] = useState(false);

    // Parallax transforms for depth
    const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
    const y2 = useTransform(scrollY, [0, 1000], [0, -150]);
    const y3 = useTransform(scrollY, [0, 1000], [0, 300]);
    
    // Interactive Spotlight Background
    const spotlightBackground = useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(255,255,255,0.06), transparent 40%)`;

    useEffect(() => {
        setMounted(true);
        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };
        
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [mouseX, mouseY]);

    // Custom Performant Scroll Event for Parallax Orb
    useEffect(() => {
        const orb = document.getElementById('parallax-orb');
        let ticking = false;

        const handleScroll = () => {
            if (!ticking && orb) {
                window.requestAnimationFrame(() => {
                    const scrollY = window.scrollY;
                    // Move orb upward (opposite to scroll) and slowly rotate it
                    orb.style.transform = `translateY(${scrollY * -0.4}px) rotate(${scrollY * 0.15}deg)`;
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div id="global-canvas" className="fixed inset-0 overflow-hidden pointer-events-none z-[-1] bg-background">
            {/* Subtle Texture (Grid) */}
            <div className="absolute inset-0 bg-grid opacity-[0.04] pointer-events-none" />
            <div className="noise-overlay absolute inset-0 z-0" />
            
            {/* Ambient Gradient Blobs (Deep Indigo, Violet, Cyan) */}
            <motion.div 
                style={{ y: y1 }} 
                className="absolute top-[5%] left-[10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] rounded-full bg-indigo-600/30 blur-[140px] mix-blend-screen mesh-blob1" 
            />
            <motion.div 
                style={{ y: y2 }} 
                className="absolute bottom-[10%] right-[10%] w-[45vw] h-[45vw] max-w-[500px] max-h-[500px] rounded-full bg-violet-600/25 blur-[140px] mix-blend-screen mesh-blob2" 
            />
            <motion.div 
                style={{ y: y3 }} 
                className="absolute top-[40%] left-[40%] w-[40vw] h-[40vw] max-w-[400px] max-h-[400px] rounded-full bg-cyan-600/20 blur-[140px] mix-blend-screen mesh-blob3" 
            />
            
            {/* Parallax Glass Orb */}
            <div id="parallax-orb"></div>
            
            {/* Interactive Cursor Glow */}
            {mounted && (
                <motion.div
                    className="absolute inset-0 z-0 opacity-50 mix-blend-screen"
                    style={{
                        background: spotlightBackground
                    }}
                />
            )}
        </div>
    );
}
