'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import ToptalBadge, { ToptalPillBadge } from '@/components/ToptalBadge';

const BOOT_COMMAND = 'whoami';

// Desktop ASCII art: Full name "SHANTANAV" + "KAPSE", title on next line, followed by overview
const STARTUP_LINES_DESKTOP = [
    { text: '   _____ __                 __                              ', color: 'text-emerald-400' },
    { text: '  / ___// /_  ____ _____   / /_____ _____  ____ __   __     ', color: 'text-emerald-400' },
    { text: '  \\__ \\/ __ \\/ __ `/ __ \\ / __/ __ `/ __ \\/ __ `/ | / /     ', color: 'text-emerald-400' },
    { text: ' ___/ / / / / /_/ / / / // /_/ /_/ / / / / /_/ /| |/ /      ', color: 'text-emerald-400' },
    { text: '/____/_/ /_/\\__,_/_/ /_/ \\__/\\__,_/_/ /_/\\__,_/ |___/       ', color: 'text-emerald-400' },
    { text: '    __ __                                                   ', color: 'text-emerald-400' },
    { text: '   / //_/____ _____  ________                               ', color: 'text-emerald-400' },
    { text: '  / ,<  / __ `/ __ \\/ ___/ _ \\                              ', color: 'text-emerald-400' },
    { text: ' / /| |/ /_/ / /_/ (__  )  __/                              ', color: 'text-emerald-400' },
    { text: '/_/ |_|\\__,_/ .___/____/\\___/                               ', color: 'text-emerald-400' },
    { text: '           /_/                                              ', color: 'text-emerald-400' },
    { text: '' },
    { text: '  Fullstack & Generative AI Engineer', color: 'text-white font-medium', append: ' · v2026.9 · Indore, IN', appendColor: 'text-slate-500' },
    { text: '  Architecting scalable backend microservices, RAG pipelines & distributed AI systems.', color: 'text-slate-400' },
    { text: '' },
    { text: '  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', color: 'text-slate-700' },
    { text: '' },
    { text: '  focus', color: 'text-sky-400/80', append: '    RAG Pipelines · LLM Agents · Distributed Systems', appendColor: 'text-slate-300' },
    { text: '  stack', color: 'text-sky-400/80', append: '    Python · FastAPI · Next.js · PostgreSQL · Docker', appendColor: 'text-slate-300' },
    { text: '  status', color: 'text-sky-400/80', append: '   ready · accepting new opportunities', appendColor: 'text-emerald-400' },
    { text: '' },
    { text: '  Ready. Scroll to explore or use nav →', color: 'text-slate-600' },
    { text: '' },
];

// Mobile ASCII art: Compact "SK" logo with title and overview
const STARTUP_LINES_MOBILE = [
    { text: '   _____ __ __', color: 'text-emerald-400' },
    { text: '  / ___// //_/  ', color: 'text-emerald-400', append: 'Shantanav Kapse', appendColor: 'text-white font-semibold' },
    { text: '  \\__ \\/ ,<     ', color: 'text-emerald-400', append: 'Fullstack & GenAI Engineer', appendColor: 'text-slate-400' },
    { text: ' ___/ / /| |    ', color: 'text-emerald-400' },
    { text: '/____/_/ |_|    ', color: 'text-emerald-400', append: 'v2026.9 · Indore, IN', appendColor: 'text-slate-600' },
    { text: '' },
    { text: '  Architecting scalable backends & RAG systems.', color: 'text-slate-400' },
    { text: '' },
    { text: '  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', color: 'text-slate-700' },
    { text: '' },
    { text: '  focus', color: 'text-sky-400/80', append: '    RAG Pipelines · LLM Agents', appendColor: 'text-slate-300' },
    { text: '  stack', color: 'text-sky-400/80', append: '    Python · FastAPI · Next.js', appendColor: 'text-slate-300' },
    { text: '  status', color: 'text-sky-400/80', append: '   ready · accepting opportunities', appendColor: 'text-emerald-400' },
    { text: '' },
    { text: '  Ready. Scroll to explore →', color: 'text-slate-600' },
    { text: '' },
];

export default function Hero() {
    const [commandTyped, setCommandTyped] = useState('');
    const [isTypingCommand, setIsTypingCommand] = useState(true);
    const [visibleLines, setVisibleLines] = useState(0);
    const [showPrompt, setShowPrompt] = useState(false);
    const commandIndexRef = useRef(0);
    const linesTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    // 1. Typewriter animation for the boot command
    useEffect(() => {
        const startTimer = setTimeout(() => {
            const typeInterval = setInterval(() => {
                commandIndexRef.current += 1;
                if (commandIndexRef.current <= BOOT_COMMAND.length) {
                    setCommandTyped(BOOT_COMMAND.slice(0, commandIndexRef.current));
                } else {
                    clearInterval(typeInterval);
                    setIsTypingCommand(false);
                }
            }, 30);

            return () => clearInterval(typeInterval);
        }, 300);

        return () => clearTimeout(startTimer);
    }, []);

    // 2. Once command finishes typing, sequentially reveal startup banner
    useEffect(() => {
        if (isTypingCommand) return;

        const maxLines = Math.max(STARTUP_LINES_DESKTOP.length, STARTUP_LINES_MOBILE.length);

        const bannerStartTimer = setTimeout(() => {
            linesTimerRef.current = setInterval(() => {
                setVisibleLines((prev) => {
                    if (prev >= maxLines) {
                        if (linesTimerRef.current) clearInterval(linesTimerRef.current);
                        setTimeout(() => setShowPrompt(true), 200);
                        return prev;
                    }
                    return prev + 1;
                });
            }, 45);
        }, 150);

        return () => {
            clearTimeout(bannerStartTimer);
            if (linesTimerRef.current) clearInterval(linesTimerRef.current);
        };
    }, [isTypingCommand]);

    const scrollToNext = () => {
        document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section
            id="hero"
            className="h-screen max-h-screen px-3 sm:px-6 md:px-8 bg-[#0f1117] relative flex flex-col overflow-hidden"
        >
            {/* Centered content shifted slightly down */}
            <div className="max-w-3xl mx-auto w-full relative z-10 flex-1 flex flex-col justify-center min-h-0 pt-3 sm:pt-6 md:pt-8">
                {/* Terminal Window & Floating Badges */}
                <div className="relative">
                    {/* Terminal Window */}
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="terminal-window"
                    >
                    <div className="terminal-titlebar">
                        <div className="flex items-center gap-2">
                            <span className="terminal-dot bg-[#ff5f57]" />
                            <span className="terminal-dot bg-[#febc2e]" />
                            <span className="terminal-dot bg-[#28c840]" />
                        </div>
                        <span className="text-[11px] text-slate-500 font-mono ml-3">
                            ~ shantanav — zsh
                        </span>
                    </div>

                    <div className="terminal-body h-[350px] sm:h-[445px] md:h-[490px] text-[10px] sm:text-[11px] md:text-[12px] leading-[1.4] overflow-x-auto overflow-y-hidden">
                        {/* Initial Command Line */}
                        <div className="flex items-center mb-2.5">
                            <span className="text-emerald-400 mr-2 select-none font-bold">❯</span>
                            <span className="text-slate-200 font-mono">{commandTyped}</span>
                            {isTypingCommand && (
                                <span className="cursor-blink text-emerald-400 ml-0.5 font-bold">▋</span>
                            )}
                        </div>

                        {/* Desktop Startup Lines */}
                        {!isTypingCommand && visibleLines > 0 && (
                            <>
                                <pre className="hidden sm:block font-mono whitespace-pre">
                                    {STARTUP_LINES_DESKTOP.slice(0, visibleLines).map((line, idx) => (
                                        <div key={idx}>
                                            {line.color ? (
                                                <>
                                                    <span className={line.color}>{line.text}</span>
                                                    {line.append && (
                                                        <span className={line.appendColor || 'text-slate-400'}>{line.append}</span>
                                                    )}
                                                </>
                                            ) : (
                                                <span className="text-slate-400">{line.text}</span>
                                            )}
                                        </div>
                                    ))}
                                </pre>

                                {/* Mobile Startup Lines */}
                                <pre className="block sm:hidden font-mono whitespace-pre text-[10px] leading-[1.45]">
                                    {STARTUP_LINES_MOBILE.slice(0, visibleLines).map((line, idx) => (
                                        <div key={idx}>
                                            {line.color ? (
                                                <>
                                                    <span className={line.color}>{line.text}</span>
                                                    {line.append && (
                                                        <span className={line.appendColor || 'text-slate-400'}>{line.append}</span>
                                                    )}
                                                </>
                                            ) : (
                                                <span className="text-slate-400">{line.text}</span>
                                            )}
                                        </div>
                                    ))}
                                </pre>
                            </>
                        )}

                        {/* Blinking prompt after startup */}
                        {showPrompt && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.15 }}
                                className="flex items-center mt-1"
                            >
                                <span className="text-emerald-400 mr-2 select-none font-bold">❯</span>
                                <span className="cursor-blink text-emerald-400 font-bold">▋</span>
                            </motion.div>
                        )}
                    </div>
                </motion.div>

                {/* Floating Toptal Badge at Top Right of Terminal Window */}
                <div className="hidden sm:block absolute -top-8 sm:-top-10 right-0 sm:-right-6 md:-right-10 lg:-right-14 xl:-right-16 z-20 pointer-events-auto">
                    <ToptalBadge />
                </div>
            </div>

            {/* Mobile Badge: sleek interactive pill under terminal on mobile (< sm) */}
            <div className="sm:hidden flex justify-center mt-3">
                <ToptalPillBadge />
            </div>
        </div>

            {/* Bottom scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 0.4 }}
                className="relative z-10 pb-5 flex flex-col items-center gap-1 cursor-pointer text-slate-500 hover:text-slate-300 transition-colors shrink-0"
                onClick={scrollToNext}
            >
                <span className="text-[10px] uppercase tracking-[0.2em] font-medium">
                    Scroll
                </span>
                <ChevronDown className="w-4 h-4 scroll-indicator" />
            </motion.div>
        </section>
    );
}
