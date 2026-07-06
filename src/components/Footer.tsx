'use client';

import { ArrowUp } from 'lucide-react';

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="border-t border-white/[0.05] bg-background relative overflow-hidden">
            <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
            <div className="max-w-5xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
                <div className="text-muted text-sm font-light">
                    © {new Date().getFullYear()} Shantanav Kapse. All rights reserved.
                </div>
                
                <button 
                    onClick={scrollToTop}
                    className="flex items-center gap-3 text-sm text-muted hover:text-foreground transition-colors group"
                >
                    Back to top
                    <div className="p-2 rounded-full bg-white/[0.03] border border-white/[0.05] group-hover:border-white/[0.1] transition-colors">
                        <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
                    </div>
                </button>
            </div>
        </footer>
    );
}
