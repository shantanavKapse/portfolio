'use client';

import { ArrowUp } from 'lucide-react';

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="border-t border-white/[0.06] bg-[#0f1117]">
            <div className="max-w-7xl mx-auto px-6 md:px-10 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="text-slate-500 text-xs font-mono">
                    © {new Date().getFullYear()} Shantanav Kapse
                </div>

                <button
                    onClick={scrollToTop}
                    className="flex items-center gap-2 text-xs font-mono text-slate-500 hover:text-slate-300 transition-colors"
                >
                    Back to top
                    <ArrowUp className="w-3.5 h-3.5" />
                </button>
            </div>
        </footer>
    );
}
