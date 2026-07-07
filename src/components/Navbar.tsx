'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    const navLinks = [
        { name: 'Capabilities', id: 'services' },
        { name: 'Work', id: 'projects' },
        { name: 'Experience', id: 'experience' },
        { name: 'Contact', id: 'contact' },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled ? 'py-6' : 'py-8'
            } flex justify-center`}
        >
            <div className={`flex items-center justify-between gap-12 rounded-full transition-all duration-500 ${
                scrolled 
                ? 'bg-white/[0.03] backdrop-blur-[40px] border border-white/10 px-6 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]' 
                : 'px-6 py-3 bg-transparent border border-transparent'
            }`}>
                <div 
                    className="text-foreground font-medium text-lg tracking-tight cursor-pointer transition-colors"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                    SK.
                </div>

                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <button
                            key={link.name}
                            onClick={() => scrollToSection(link.id)}
                            className="text-sm font-medium text-muted hover:text-foreground transition-colors tracking-wide"
                        >
                            {link.name}
                        </button>
                    ))}
                </div>

                <button
                    onClick={() => scrollToSection('contact')}
                    className="px-5 py-2.5 bg-white text-black text-sm font-medium rounded-full transition-all hover:scale-105 shadow-[0_0_15px_rgba(255,255,255,0.1)]"
                >
                    Let's Talk
                </button>
            </div>
        </motion.nav>
    );
}
