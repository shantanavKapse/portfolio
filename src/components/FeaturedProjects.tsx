'use client';

import { motion } from 'framer-motion';
import { projects } from '@/data/projects';
import ProjectCard from './ProjectCard';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export default function FeaturedProjects() {
    return (
        <section className="py-20 md:py-24 px-6 relative z-10 bg-transparent" id="projects">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                    variants={staggerContainer}
                    className="mb-16 md:mb-24"
                >
                    <motion.h2
                        variants={fadeInUp}
                        className="text-4xl md:text-6xl font-semibold mb-6 text-gradient tracking-tighter"
                    >
                        Selected Work.
                    </motion.h2>
                    <motion.p
                        variants={fadeInUp}
                        className="text-muted text-lg max-w-xl leading-relaxed"
                    >
                        A showcase of robust backend systems and AI-powered applications.
                    </motion.p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                    variants={staggerContainer}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
                >
                    {projects.map((project, index) => (
                        <div key={project.slug} className={index === 0 || index === 3 ? "md:col-span-2" : "md:col-span-1"}>
                            <ProjectCard project={project} />
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
