'use client';

import Link from 'next/link';
import { ArrowLeft, Home } from 'lucide-react';

export default function NotFound() {
    return (
        <main className="min-h-screen bg-[#0f1117] flex items-center justify-center px-6 py-24 relative overflow-hidden">
            {/* Ambient glows */}
            <div className="ambient-glow bg-emerald-500/10 w-[500px] h-[500px] -top-32 -right-32" />
            <div className="ambient-glow bg-blue-500/10 w-[400px] h-[400px] -bottom-32 -left-32" />

            <div className="max-w-lg w-full relative z-10">
                {/* Terminal Window */}
                <div className="terminal-window shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
                    <div className="terminal-titlebar">
                        <div className="flex items-center gap-2">
                            <span className="terminal-dot bg-[#ff5f57]" />
                            <span className="terminal-dot bg-[#febc2e]" />
                            <span className="terminal-dot bg-[#28c840]" />
                        </div>
                        <span className="text-xs text-slate-500 font-mono ml-3">
                            ~ 404 — zsh
                        </span>
                    </div>

                    <div className="terminal-body font-mono text-xs sm:text-[13px] leading-relaxed p-6 space-y-4">
                        <div>
                            <div className="flex items-center gap-2 text-slate-400">
                                <span className="text-emerald-400 font-bold">❯</span>
                                <span>curl -I https://shantanav.dev/this-page</span>
                            </div>
                            <p className="text-rose-400 mt-2">
                                HTTP/2 404 Not Found
                            </p>
                            <p className="text-slate-500 mt-1">
                                error: the requested resource does not exist or has been relocated.
                            </p>
                        </div>

                        <div className="border-t border-white/[0.06] pt-3">
                            <div className="flex items-center gap-2 text-slate-400">
                                <span className="text-emerald-400 font-bold">❯</span>
                                <span>diagnostics --resolve</span>
                            </div>
                            <p className="text-slate-300 mt-1">
                                recommendation: navigate back to the main console.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                    <Link
                        href="/"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-xs transition-all shadow-[0_4px_16px_rgba(16,185,129,0.25)]"
                    >
                        <Home className="w-3.5 h-3.5" />
                        Return to Home
                    </Link>
                    <Link
                        href="/#projects"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-300 hover:text-white text-xs font-medium transition-all"
                    >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        Explore Projects
                    </Link>
                </div>
            </div>
        </main>
    );
}
