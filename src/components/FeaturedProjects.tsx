'use client';

import { motion } from 'framer-motion';
import { projects } from '@/data/projects';
import ProjectCard from './ProjectCard';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export default function FeaturedProjects() {
    return (
        <section className="py-20 px-6 bg-slate-900/30" id="projects">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                    variants={staggerContainer}
                    className="text-center mb-16"
                >
                    <motion.h2
                        variants={fadeInUp}
                        className="text-4xl md:text-5xl font-bold mb-4 text-white"
                    >
                        Featured Projects
                    </motion.h2>
                    <motion.p
                        variants={fadeInUp}
                        className="text-slate-400 text-lg max-w-2xl mx-auto"
                    >
                        Real-world case studies showcasing technical expertise and business impact
                    </motion.p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                    variants={staggerContainer}
                    className="grid md:grid-cols-2 gap-8"
                >
                    {projects.map((project) => (
                        <ProjectCard key={project.slug} project={project} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
