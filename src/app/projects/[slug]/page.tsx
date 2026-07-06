import { projects } from '@/data/projects';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Github, ExternalLink } from 'lucide-react';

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
        <main className="min-h-screen py-32 px-6 relative bg-background overflow-hidden">
            <div className="max-w-4xl mx-auto relative z-10">
                {/* Back button */}
                <Link
                    href="/#projects"
                    className="inline-flex items-center gap-2 text-muted hover:text-foreground transition-colors mb-16 group text-sm uppercase tracking-widest font-medium"
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    Back to Projects
                </Link>

                {/* Header */}
                <div className="mb-16 md:mb-24">
                    <p className="text-sm text-white/50 font-medium uppercase tracking-widest mb-4">
                        {project.category}
                    </p>
                    <h1 className="text-5xl md:text-7xl font-semibold text-gradient tracking-tighter mb-6 leading-[1.1]">
                        {project.title}
                    </h1>
                    <p className="text-xl md:text-2xl text-muted font-light leading-relaxed mb-10 max-w-3xl">
                        {project.summary}
                    </p>

                    {/* GitHub link button */}
                    {project.githubUrl && (
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 px-6 py-3 bg-white/[0.03] border border-white/[0.05] hover:border-white/[0.1] hover:bg-white/[0.05] text-foreground rounded-full font-medium transition-all duration-300 group backdrop-blur-sm"
                        >
                            <Github className="w-5 h-5 text-white/80" />
                            View Source Code
                            <ExternalLink className="w-4 h-4 text-muted group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                        </a>
                    )}
                </div>

                {/* Content Sections */}
                <div className="grid grid-cols-1 gap-6 md:gap-8">
                    {/* The Challenge */}
                    <section className="glass-card p-8 md:p-12 group transition-all duration-300">
                        <h2 className="text-xs text-white/50 uppercase tracking-widest font-medium mb-6">
                            01. The Challenge
                        </h2>
                        <p className="text-zinc-300 leading-relaxed text-lg font-light">
                            {project.challenge}
                        </p>
                    </section>

                    {/* The Solution */}
                    <section className="glass-card p-8 md:p-12 group transition-all duration-300">
                        <h2 className="text-xs text-white/50 uppercase tracking-widest font-medium mb-6">
                            02. The Solution
                        </h2>
                        <p className="text-zinc-300 leading-relaxed text-lg font-light">
                            {project.solution}
                        </p>
                    </section>

                    {/* Technical Architecture */}
                    <section className="glass-card p-8 md:p-12 group transition-all duration-300">
                        <h2 className="text-xs text-white/50 uppercase tracking-widest font-medium mb-6">
                            03. Technical Architecture
                        </h2>
                        <p className="text-zinc-300 mb-8 text-lg font-light leading-relaxed">
                            A highly optimized technology stack carefully selected for performance, scalability, and maintainability.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            {project.techStack.map((tech, index) => (
                                <span
                                    key={index}
                                    className="px-4 py-2 bg-white/[0.03] border border-white/[0.05] rounded-full text-sm text-zinc-300 font-medium tracking-wide"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </section>

                    {/* Key Outcomes */}
                    <section className="glass-card p-8 md:p-12 relative overflow-hidden group transition-all duration-300">
                        <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-transparent group-hover:from-white/[0.02] transition-colors duration-500 pointer-events-none" />
                        
                        <div className="relative z-10">
                            <h2 className="text-xs text-white/50 uppercase tracking-widest font-medium mb-8">
                                04. Key Outcomes
                            </h2>
                            <div className="space-y-6">
                                {project.outcomes.map((outcome, index) => (
                                    <div key={index} className="flex items-start gap-4">
                                        <div className="p-1.5 rounded-full bg-white/[0.03] border border-white/[0.05] flex-shrink-0 mt-1">
                                            <CheckCircle2 className="w-4 h-4 text-white/80" />
                                        </div>
                                        <p className="text-zinc-300 text-lg leading-relaxed font-light">
                                            {outcome}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                </div>

                {/* CTA */}
                <div className="mt-24 text-center">
                    <p className="text-muted text-lg font-light mb-8">
                        Interested in building something similar?
                    </p>
                    <Link
                        href="/#contact"
                        className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black hover:scale-105 rounded-full font-medium transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)] group"
                    >
                        Let's Talk
                        <ArrowLeft className="w-4 h-4 rotate-180 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </div>
        </main>
    );
}
