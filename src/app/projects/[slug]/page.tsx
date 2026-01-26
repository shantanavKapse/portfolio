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
        <main className="min-h-screen py-20 px-6">
            <div className="max-w-5xl mx-auto">
                {/* Back button */}
                <Link
                    href="/#projects"
                    className="inline-flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors mb-8 group"
                >
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                    Back to Projects
                </Link>

                {/* Header */}
                <div className="mb-12">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-sm font-medium rounded-full border border-blue-500/20">
                            {project.category}
                        </span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        {project.title}
                    </h1>
                    <p className="text-xl text-slate-300 leading-relaxed mb-6">
                        {project.summary}
                    </p>

                    {/* GitHub link button */}
                    {project.githubUrl && (
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800/50 hover:bg-slate-700/50 backdrop-blur-sm text-white rounded-lg font-semibold transition-all duration-300 border border-slate-700 hover:border-blue-500/50 group"
                        >
                            <Github className="w-5 h-5" />
                            View on GitHub
                            <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </a>
                    )}
                </div>

                {/* The Challenge */}
                <section className="mb-12">
                    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
                        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                            <span className="w-8 h-8 bg-red-500/10 rounded-lg flex items-center justify-center text-red-400 text-sm font-bold">
                                1
                            </span>
                            The Challenge
                        </h2>
                        <p className="text-slate-300 leading-relaxed text-lg">
                            {project.challenge}
                        </p>
                    </div>
                </section>

                {/* The Solution */}
                <section className="mb-12">
                    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
                        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                            <span className="w-8 h-8 bg-green-500/10 rounded-lg flex items-center justify-center text-green-400 text-sm font-bold">
                                2
                            </span>
                            The Solution
                        </h2>
                        <p className="text-slate-300 leading-relaxed text-lg">
                            {project.solution}
                        </p>
                    </div>
                </section>

                {/* Technical Architecture */}
                <section className="mb-12">
                    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
                        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                            <span className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-400 text-sm font-bold">
                                3
                            </span>
                            Technical Architecture
                        </h2>
                        <p className="text-slate-300 mb-6 text-lg">
                            This project leverages a carefully selected technology stack to ensure scalability, performance, and maintainability:
                        </p>
                        <div className="grid sm:grid-cols-2 gap-3">
                            {project.techStack.map((tech, index) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-3 bg-slate-900/50 px-4 py-3 rounded-lg border border-slate-700/50"
                                >
                                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                                    <span className="text-slate-200 font-medium">{tech}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Key Outcomes */}
                <section className="mb-12">
                    <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 backdrop-blur-sm border border-blue-500/20 rounded-xl p-8">
                        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                            <span className="w-8 h-8 bg-cyan-500/10 rounded-lg flex items-center justify-center text-cyan-400 text-sm font-bold">
                                4
                            </span>
                            Key Outcomes
                        </h2>
                        <div className="space-y-4">
                            {project.outcomes.map((outcome, index) => (
                                <div key={index} className="flex items-start gap-3">
                                    <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                                    <p className="text-slate-200 text-lg leading-relaxed">
                                        {outcome}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <div className="text-center pt-8 border-t border-slate-700">
                    <p className="text-slate-400 mb-6">
                        Interested in similar results for your project?
                    </p>
                    <Link
                        href="/#contact"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50"
                    >
                        Let's Talk
                    </Link>
                </div>
            </div>
        </main>
    );
}
