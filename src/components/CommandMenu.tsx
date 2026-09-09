'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Cpu, Code2, Briefcase, Mail, BookOpen, X } from 'lucide-react';
import { useRouter, usePathname } from 'next/navigation';

interface AppTile {
    id: string;
    label: string;
    icon: React.ElementType;
    gradient: string;
    border: string;
    iconColor: string;
}

const appTiles: AppTile[] = [
    {
        id: 'hero',
        label: 'Home',
        icon: Terminal,
        gradient: 'from-[#2e303b] via-[#1c1e26] to-[#0e1017]',
        border: 'border-white/20',
        iconColor: 'text-emerald-400',
    },
    {
        id: 'services',
        label: 'Capabilities',
        icon: Cpu,
        gradient: 'from-[#4f46e5] via-[#3730a3] to-[#1e1b4b]',
        border: 'border-indigo-400/30',
        iconColor: 'text-indigo-200',
    },
    {
        id: 'projects',
        label: 'Projects',
        icon: Code2,
        gradient: 'from-[#0284c7] via-[#0369a1] to-[#075985]',
        border: 'border-sky-400/30',
        iconColor: 'text-sky-200',
    },
    {
        id: 'experience',
        label: 'Experience',
        icon: Briefcase,
        gradient: 'from-[#d97706] via-[#b45309] to-[#78350f]',
        border: 'border-amber-400/30',
        iconColor: 'text-amber-200',
    },
    {
        id: 'articles',
        label: 'Articles',
        icon: BookOpen,
        gradient: 'from-[#7c3aed] via-[#6d28d9] to-[#4c1d95]',
        border: 'border-purple-400/30',
        iconColor: 'text-purple-200',
    },
    {
        id: 'contact',
        label: 'Contact',
        icon: Mail,
        gradient: 'from-[#059669] via-[#047857] to-[#064e3b]',
        border: 'border-emerald-400/30',
        iconColor: 'text-emerald-200',
    },
];

export default function CommandMenu() {
    const [open, setOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const router = useRouter();
    const pathname = usePathname();

    // Close on click outside
    useEffect(() => {
        if (!open) return;

        const handleClick = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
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
            const el = document.getElementById(id);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth' });
                const hash = id === 'hero' ? '' : `#${id}`;
                window.history.pushState(null, '', hash || '/');
            }
        } else {
            router.push(id === 'hero' ? '/' : `/#${id}`);
        }
    };

    return (
        <div
            ref={containerRef}
            className="fixed top-7 right-8 md:top-8 md:right-10 flex flex-col items-end"
            style={{ zIndex: 200 }}
        >
            {/* Overlay backdrop when open */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18 }}
                        onClick={() => setOpen(false)}
                        className="fixed inset-0 bg-black/40 backdrop-blur-xs -z-10"
                    />
                )}
            </AnimatePresence>

            {/* Trigger Button: macOS Terminal App Tile */}
            <button
                onClick={() => setOpen((prev) => !prev)}
                className={`group flex flex-col items-center gap-1 cursor-pointer focus:outline-none select-none transition-opacity duration-150 ${
                    open ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
                aria-label="Toggle navigation group"
            >
                {/* App Icon Tile */}
                <div className="relative w-10 h-10 rounded-[10px] bg-gradient-to-b from-[#2e303b] via-[#1a1b22] to-[#0f1015] border border-white/[0.14] group-hover:border-white/30 group-hover:scale-105 transition-all duration-200 flex flex-col overflow-hidden shadow-[0_4px_14px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-1px_0_rgba(0,0,0,0.4)]">
                    {/* Top mini title bar with colored dots */}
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

            {/* Expanded State: macOS Launchpad Group Folder */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.18 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.18 }}
                        transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 28,
                        }}
                        style={{
                            transformOrigin: 'calc(100% - 20px) 20px',
                        }}
                        className="absolute top-0 right-0 w-[270px] sm:w-[290px] rounded-2xl bg-[#14161f]/95 backdrop-blur-2xl border border-white/12 shadow-[0_24px_70px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.15)] p-4 select-none overflow-hidden"
                    >
                        {/* macOS Folder Header */}
                        <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/[0.07]">
                            <div className="flex items-center gap-2">
                                <div className="flex items-center gap-1.5">
                                    <button
                                        onClick={() => setOpen(false)}
                                        className="w-3 h-3 rounded-full bg-[#ff5f57] hover:brightness-110 flex items-center justify-center group/btn cursor-pointer"
                                        aria-label="Close group"
                                    >
                                        <X className="w-2 h-2 text-black/70 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                                    </button>
                                    <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                                    <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                                </div>
                                <span className="text-xs font-semibold text-slate-300 font-display ml-1">
                                    Navigation
                                </span>
                            </div>
                            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                                {appTiles.length} apps
                            </span>
                        </div>

                        {/* App Tiles Grid */}
                        <div className="grid grid-cols-3 gap-y-3.5 gap-x-2 justify-items-center py-1">
                            {appTiles.map((app, index) => {
                                const Icon = app.icon;
                                return (
                                    <motion.button
                                        key={app.id}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{
                                            delay: index * 0.025,
                                            type: 'spring',
                                            stiffness: 400,
                                            damping: 25,
                                        }}
                                        onClick={() => handleNavigate(app.id)}
                                        className="group/tile flex flex-col items-center gap-1.5 p-1 rounded-xl hover:bg-white/[0.04] transition-colors cursor-pointer w-full focus:outline-none"
                                    >
                                        {/* macOS App Icon Tile */}
                                        <div
                                            className={`relative w-12 h-12 rounded-[13px] bg-gradient-to-b ${app.gradient} border ${app.border} shadow-[0_4px_12px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.25),inset_0_-1px_0_rgba(0,0,0,0.3)] group-hover/tile:scale-110 group-hover/tile:shadow-[0_8px_20px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.35)] group-active/tile:scale-95 transition-all duration-200 flex items-center justify-center`}
                                        >
                                            {app.id === 'hero' ? (
                                                <div className="w-full h-full flex flex-col overflow-hidden rounded-[12px]">
                                                    <div className="h-2 w-full bg-black/40 border-b border-white/[0.06] flex items-center px-1 gap-[2px]">
                                                        <span className="w-0.5 h-0.5 rounded-full bg-[#ff5f57]" />
                                                        <span className="w-0.5 h-0.5 rounded-full bg-[#febc2e]" />
                                                        <span className="w-0.5 h-0.5 rounded-full bg-[#28c840]" />
                                                    </div>
                                                    <div className="flex-1 bg-black/50 flex items-center justify-center">
                                                        <span className="font-mono text-[11px] font-bold text-slate-200 tracking-tighter leading-none group-hover/tile:text-emerald-400 transition-colors">
                                                            &gt;<span className="text-emerald-400 font-normal">_</span>
                                                        </span>
                                                    </div>
                                                </div>
                                            ) : (
                                                <Icon
                                                    className={`w-5 h-5 ${app.iconColor} drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)] group-hover/tile:scale-105 transition-transform`}
                                                    strokeWidth={1.75}
                                                />
                                            )}
                                        </div>

                                        {/* App Label */}
                                        <span className="text-[10px] font-medium text-slate-400 group-hover/tile:text-white transition-colors tracking-tight text-center truncate max-w-[70px]">
                                            {app.label}
                                        </span>
                                    </motion.button>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
