'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRouter, usePathname } from 'next/navigation';

const navItems = [
    { id: 'hero', label: 'Home', shortcut: '~' },
    { id: 'services', label: 'Capabilities', shortcut: '/cap' },
    { id: 'projects', label: 'Projects', shortcut: '/proj' },
    { id: 'experience', label: 'Experience', shortcut: '/exp' },
    { id: 'contact', label: 'Contact', shortcut: '/msg' },
];

export default function CommandMenu() {
    const [open, setOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const router = useRouter();
    const pathname = usePathname();

    // Close on click outside
    useEffect(() => {
        if (!open) return;

        const handleClick = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };

        const timer = setTimeout(() => {
            document.addEventListener('click', handleClick);
        }, 0);

        return () => {
            clearTimeout(timer);
            document.removeEventListener('click', handleClick);
        };
    }, [open]);

    // Close on Escape
    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setOpen(false);
        };
        document.addEventListener('keydown', handleKey);
        return () => document.removeEventListener('keydown', handleKey);
    }, []);

    const handleNavigate = (id: string) => {
        setOpen(false);
        const isHomePage = pathname === '/';

        if (isHomePage) {
            // Scroll smoothly and update hash in URL
            const el = document.getElementById(id);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth' });
                // Update URL hash without triggering a page reload
                const hash = id === 'hero' ? '' : `#${id}`;
                window.history.pushState(null, '', hash || '/');
            }
        } else {
            // On other pages (e.g. /projects/[slug]), navigate to homepage section
            router.push(id === 'hero' ? '/' : `/#${id}`);
        }
    };


    return (
        <div ref={menuRef} className="fixed top-7 right-8 md:top-8 md:right-10" style={{ zIndex: 200 }}>
            {/* macOS Terminal App Icon & Label */}
            <button
                onClick={() => setOpen((prev) => !prev)}
                className="group flex flex-col items-center gap-1 cursor-pointer focus:outline-none select-none"
                aria-label="Toggle navigation menu"
            >
                {/* App Icon Tile */}
                <div
                    className={`relative w-10 h-10 rounded-[10px] bg-gradient-to-b from-[#2e303b] via-[#1a1b22] to-[#0f1015] border transition-all duration-200 flex flex-col overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-1px_0_rgba(0,0,0,0.4)] ${
                        open
                            ? 'border-emerald-400/50 scale-105 shadow-[0_0_16px_rgba(16,185,129,0.3),inset_0_1px_0_rgba(255,255,255,0.3)]'
                            : 'border-white/[0.14] group-hover:border-white/30 group-hover:scale-105'
                    }`}
                >
                    {/* Top mini title bar */}
                    <div className="h-2.5 w-full bg-black/40 border-b border-white/[0.06] flex items-center px-1.5 gap-[3px]">
                        <span className="w-1 h-1 rounded-full bg-[#ff5f57]" />
                        <span className="w-1 h-1 rounded-full bg-[#febc2e]" />
                        <span className="w-1 h-1 rounded-full bg-[#28c840]" />
                    </div>

                    {/* Terminal screen area */}
                    <div className="flex-1 bg-black/50 flex items-center justify-center">
                        <span className="font-mono text-[11px] font-bold text-slate-200 tracking-tighter leading-none group-hover:text-emerald-400 transition-colors">
                            &gt;<span className="text-emerald-400 font-normal">_</span>
                        </span>
                    </div>
                </div>

                {/* Navbar caption label */}
                <span className="text-[10px] font-medium text-slate-400 tracking-tight group-hover:text-slate-200 transition-colors">
                    navbar
                </span>
            </button>

            {/* Dropdown Menu */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, scaleY: 0.9, y: -4 }}
                        animate={{ opacity: 1, scaleY: 1, y: 0 }}
                        exit={{ opacity: 0, scaleY: 0.9, y: -4 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        style={{ transformOrigin: 'top right' }}
                        className="absolute top-full right-0 mt-2 w-56 rounded-xl bg-[#141721]/95 backdrop-blur-2xl border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.5)]"
                    >
                        <div className="px-3 py-2 border-b border-white/[0.06]">
                            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                                Navigate
                            </span>
                        </div>

                        <div className="py-1.5 px-1.5">
                            {navItems.map((item, i) => (
                                <motion.button
                                    key={item.id}
                                    initial={{ opacity: 0, x: -6 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.03 + i * 0.035, duration: 0.18 }}
                                    onClick={() => handleNavigate(item.id)}
                                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-300 hover:bg-white/[0.06] hover:text-white transition-colors group cursor-pointer"
                                >
                                    <ArrowRight className="w-3 h-3 text-slate-500 group-hover:text-emerald-400 transition-colors" />
                                    <span className="flex-1 text-left">{item.label}</span>
                                    <span className="text-[10px] font-mono text-slate-600 group-hover:text-slate-400 transition-colors">
                                        {item.shortcut}
                                    </span>
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
