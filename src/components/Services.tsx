'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import { Server, Brain, Layers } from 'lucide-react';
import { fadeInUp, sectionStagger } from '@/lib/animations';

const capabilities = [
    {
        icon: Server,
        title: 'Backend Engineering',
        description: 'High-performance APIs & Microservices. FastAPI, Django, Node. Sub-100ms latency at scale.',
    },
    {
        icon: Brain,
        title: 'AI & LLM Integration',
        description: 'RAG pipelines, conversational AI, automation agents. Prototype to production-grade.',
    },
    {
        icon: Layers,
        title: 'Full-Stack Development',
        description: 'End-to-end applications from database to UI. Architecture through deployment.',
    },
];

const STREAMING_TOKENS = `Shantanav Kapse is a Fullstack & Generative AI Engineer with 4+ years of production experience architecting high-throughput distributed backends and production LLM systems. Across Turing, Worth Technologies, and Odanta, he specialized in scaling microservices, event-driven architectures with Apache Kafka, and low-latency APIs handling 10,000+ req/sec. In Generative AI, he engineers production RAG pipelines, autonomous agents, and vector search with QDrant and LangChain. Currently an Independent Consultant, he partners with startups and enterprise teams to deliver resilient, production-grade applications.`;

function TelemetrySandbox() {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });
    const [tokens, setTokens] = useState('');
    const [tokenCount, setTokenCount] = useState(0);
    const [status, setStatus] = useState<'idle' | 'streaming' | 'complete'>('idle');
    const [ttft, setTtft] = useState<number | null>(null);
    const [tokensPerSec, setTokensPerSec] = useState<number | null>(null);
    const startTimeRef = useRef<number>(0);
    const firstTokenTimeRef = useRef<number>(0);
    const tokenWords = useRef(STREAMING_TOKENS.split(' '));
    const indexRef = useRef(0);

    const startStreaming = useCallback(() => {
        setTokens('');
        setTokenCount(0);
        setStatus('streaming');
        setTtft(null);
        setTokensPerSec(null);
        indexRef.current = 0;
        startTimeRef.current = performance.now();

        const ttftDelay = 80 + Math.random() * 120;
        setTimeout(() => {
            firstTokenTimeRef.current = performance.now();
            setTtft(Math.round(firstTokenTimeRef.current - startTimeRef.current));
        }, ttftDelay);
    }, []);

    useEffect(() => {
        if (isInView && status === 'idle') {
            const timer = setTimeout(startStreaming, 500);
            return () => clearTimeout(timer);
        }
    }, [isInView, status, startStreaming]);

    useEffect(() => {
        if (status !== 'streaming') return;

        const interval = setInterval(() => {
            if (indexRef.current >= tokenWords.current.length) {
                clearInterval(interval);
                setStatus('complete');
                const elapsed = (performance.now() - firstTokenTimeRef.current) / 1000;
                setTokensPerSec(Math.round((tokenWords.current.length / elapsed) * 10) / 10);
                return;
            }

            indexRef.current += 1;
            setTokens(tokenWords.current.slice(0, indexRef.current).join(' '));
            setTokenCount(indexRef.current);

            if (firstTokenTimeRef.current > 0) {
                const elapsed = (performance.now() - firstTokenTimeRef.current) / 1000;
                if (elapsed > 0) {
                    setTokensPerSec(Math.round((indexRef.current / elapsed) * 10) / 10);
                }
            }
        }, 30 + Math.random() * 40);

        return () => clearInterval(interval);
    }, [status]);

    return (
        <div ref={ref} className="terminal-window h-[460px] sm:h-[450px] lg:h-full lg:min-h-[460px] flex flex-col justify-between">
            <div className="terminal-titlebar">
                <div className="flex items-center gap-2">
                    <span className="terminal-dot bg-[#ff5f57]" />
                    <span className="terminal-dot bg-[#febc2e]" />
                    <span className="terminal-dot bg-[#28c840]" />
                </div>
                <span className="text-xs text-slate-500 font-mono ml-4">
                    llm-telemetry
                </span>
            </div>

            <div className="terminal-body flex-1 flex flex-col justify-between">
                <div>
                    <div className="mb-3">
                        <span className="text-slate-500 font-mono text-[10px] uppercase tracking-wider">prompt</span>
                        <p className="text-slate-400 text-xs mt-1 font-mono">
                            &quot;Summarize Shantanav&apos;s background, work experience, and core capabilities.&quot;
                        </p>
                    </div>

                    <div className="border-t border-white/[0.06] my-3" />

                    <div className="h-[225px] sm:h-[210px] md:h-[200px] lg:h-[220px] overflow-hidden">
                        <span className="text-slate-500 font-mono text-[10px] uppercase tracking-wider">response</span>
                        <p className="text-slate-300 text-xs mt-1 font-mono leading-relaxed">
                            {tokens}
                            {status === 'streaming' && (
                                <span className="cursor-blink text-emerald-400 ml-0.5">▋</span>
                            )}
                        </p>
                    </div>
                </div>

                <div className="mt-4">
                    <div className="border-t border-white/[0.06] mb-3" />

                    <div className="flex flex-wrap gap-2">
                        <span className={`metric-badge ${ttft !== null ? 'metric-badge-active' : 'metric-badge-idle'}`}>
                            TTFT: {ttft !== null ? `${ttft}ms` : '---'}
                        </span>
                        <span className={`metric-badge ${tokensPerSec !== null ? 'metric-badge-active' : 'metric-badge-idle'}`}>
                            tokens/sec: {tokensPerSec !== null ? tokensPerSec : '---'}
                        </span>
                        <span className="metric-badge metric-badge-idle">
                            tokens: {tokenCount}
                        </span>
                        <span className="metric-badge metric-badge-idle">
                            model: gpt-4-turbo
                        </span>
                        <span className={`metric-badge ${
                            status === 'streaming' ? 'metric-badge-active' : 'metric-badge-idle'
                        }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${
                                status === 'streaming' ? 'bg-emerald-400 status-pulse' : status === 'complete' ? 'bg-slate-500' : 'bg-slate-600'
                            }`} />
                            {status}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function Services() {
    return (
        <section id="services" className="section-darker relative py-24 md:py-32 px-6 md:px-10">
            <div className="max-w-6xl mx-auto relative z-10">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={sectionStagger}
                    className="mb-14 md:mb-16"
                >
                    <motion.p
                        variants={fadeInUp}
                        className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-400/70 mb-3"
                    >
                        What I Do
                    </motion.p>
                    <motion.h2
                        variants={fadeInUp}
                        className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white"
                    >
                        Capabilities
                    </motion.h2>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
                    {/* Left: Capabilities (equal height matching the terminal component) */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={sectionStagger}
                        className="flex flex-col justify-between gap-4 lg:gap-5 h-full"
                    >
                        {capabilities.map((cap) => {
                            const Icon = cap.icon;
                            return (
                                <motion.div
                                    key={cap.title}
                                    variants={fadeInUp}
                                    className="glass-card p-5 md:p-6 flex items-center gap-4.5 group flex-1"
                                >
                                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.06] group-hover:border-emerald-500/20 group-hover:bg-emerald-500/[0.06] transition-all shrink-0">
                                        <Icon className="w-5 h-5 text-slate-400 group-hover:text-emerald-400 transition-colors" strokeWidth={1.5} />
                                    </div>
                                    <div>
                                        <h3 className="font-display text-[15px] font-semibold text-white mb-1">
                                            {cap.title}
                                        </h3>
                                        <p className="text-sm text-slate-400 leading-relaxed">
                                            {cap.description}
                                        </p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>

                    {/* Right: Telemetry Terminal */}
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="h-full flex flex-col"
                    >
                        <TelemetrySandbox />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
