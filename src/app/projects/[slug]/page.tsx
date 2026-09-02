import { projects } from '@/data/projects';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Github, ExternalLink, CheckCircle2 } from 'lucide-react';

interface ProjectPageProps {
    params: Promise<{
        slug: string;
    }>;
}

export async function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

export default async function ProjectPage({ params }: ProjectPageProps) {
    const { slug } = await params;
    const project = projects.find((p) => p.slug === slug);

    if (!project) {
        notFound();
    }

    return (
        <main className="min-h-screen py-32 px-6 md:px-10 bg-[#0f1117] relative overflow-hidden">
            {/* Ambient background glows */}
            <div className="ambient-glow bg-emerald-500/10 w-[500px] h-[500px] top-10 right-0" />
            <div className="ambient-glow bg-blue-500/8 w-[400px] h-[400px] bottom-10 left-0" />

            <div className="max-w-3xl mx-auto relative z-10">
                {/* Back link */}
                <Link
                    href="/#projects"
                    className="inline-flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-slate-300 transition-colors mb-14 uppercase tracking-wider"
                >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back to Projects
                </Link>

                {/* Header */}
                <div className="mb-14">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="tag font-mono text-[10px] uppercase tracking-wider">
                            {project.category}
                        </span>
                    </div>
                    <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4 leading-tight">
                        {project.title}
                    </h1>
                    <p className="text-base md:text-lg text-slate-400 font-light leading-relaxed mb-8 max-w-2xl">
                        {project.summary}
                    </p>

                    {/* GitHub link */}
                    {project.githubUrl && (
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-white/[0.05] hover:bg-white/[0.08] border border-white/10 rounded-xl text-xs font-medium text-slate-300 hover:text-white transition-all shadow-sm"
                        >
                            <Github className="w-4 h-4" />
                            View Source Code
                            <ExternalLink className="w-3 h-3 text-slate-500" />
                        </a>
                    )}
                </div>

                {/* Content Sections */}
                <div className="space-y-6">
                    {/* Challenge */}
                    <section className="glass-card p-6 md:p-8">
                        <h2 className="text-[11px] font-mono uppercase tracking-wider text-emerald-400/80 mb-3">
                            01. The Challenge
                        </h2>
                        <p className="text-sm md:text-[15px] text-slate-300 font-light leading-relaxed">
                            {project.challenge}
                        </p>
                    </section>

                    {/* Solution */}
                    <section className="glass-card p-6 md:p-8">
                        <h2 className="text-[11px] font-mono uppercase tracking-wider text-blue-400/80 mb-3">
                            02. The Solution
                        </h2>
                        <p className="text-sm md:text-[15px] text-slate-300 font-light leading-relaxed">
                            {project.solution}
                        </p>
                    </section>

                    {/* Tech Stack */}
                    <section className="glass-card p-6 md:p-8">
                        <h2 className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-4">
                            03. Tech Stack
                        </h2>
                        <div className="flex flex-wrap gap-2">
                            {project.techStack.map((tech, index) => (
                                <span
                                    key={index}
                                    className="tag font-mono text-xs"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </section>

                    {/* Outcomes */}
                    <section className="glass-card p-6 md:p-8">
                        <h2 className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 mb-4">
                            04. Key Outcomes & Impact
                        </h2>
                        <div className="space-y-3.5">
                            {project.outcomes.map((outcome, index) => (
                                <div key={index} className="flex items-start gap-3">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                    <p className="text-sm md:text-[15px] text-slate-300 font-light leading-relaxed">
                                        {outcome}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* CTA */}
                <div className="mt-16 pt-8 border-t border-white/[0.06] text-center">
                    <p className="text-sm text-slate-400 mb-4">
                        Interested in building something similar?
                    </p>
                    <Link
                        href="/#contact"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-black font-display font-semibold text-sm rounded-xl transition-all shadow-[0_4px_20px_rgba(16,185,129,0.2)]"
                    >
                        Let&apos;s Talk
                        <ArrowLeft className="w-4 h-4 rotate-180" />
                    </Link>
                </div>
            </div>
        </main>
    );
}
