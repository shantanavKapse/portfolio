'use client';

import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import { useState } from 'react';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real application, you would send this data to a backend
        console.log('Form submitted:', formData);
        alert('Thank you for your message! I will get back to you soon.');
        setFormData({ name: '', email: '', message: '' });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    return (
        <section className="py-20 md:py-24 px-6 bg-background relative" id="contact">
            <div className="max-w-5xl mx-auto relative z-10">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                    variants={staggerContainer}
                    className="mb-16 md:mb-24 text-center md:text-left"
                >
                    <motion.h2
                        variants={fadeInUp}
                        className="text-4xl md:text-6xl font-semibold mb-6 text-gradient tracking-tighter"
                    >
                        Get In Touch.
                    </motion.h2>
                    <motion.p
                        variants={fadeInUp}
                        className="text-muted text-lg max-w-xl leading-relaxed mx-auto md:mx-0"
                    >
                        Have a project in mind or want to discuss opportunities? Let's talk.
                    </motion.p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-16 md:gap-24">
                    {/* Contact Form */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-100px' }}
                        variants={staggerContainer}
                    >
                        <motion.form variants={fadeInUp} onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-muted uppercase tracking-widest mb-2">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 bg-white/5 border border-white/10 text-foreground placeholder-zinc-500 focus:outline-none focus:border-indigo-500/50 focus:bg-white/10 transition-all rounded-lg"
                                    placeholder="Jane Doe"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-muted uppercase tracking-widest mb-2">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 bg-white/5 border border-white/10 text-foreground placeholder-zinc-500 focus:outline-none focus:border-indigo-500/50 focus:bg-white/10 transition-all rounded-lg"
                                    placeholder="jane@example.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-muted uppercase tracking-widest mb-2">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={4}
                                    className="w-full px-4 py-3 bg-white/5 border border-white/10 text-foreground placeholder-zinc-500 focus:outline-none focus:border-indigo-500/50 focus:bg-white/10 transition-all rounded-lg resize-none"
                                    placeholder="Tell me about your project..."
                                />
                            </div>

                            <button
                                type="submit"
                                className="group w-full px-8 py-4 bg-white text-black hover:bg-zinc-200 font-medium transition-colors duration-300 flex items-center justify-center gap-3 rounded-lg shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                            >
                                Send Message
                                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </motion.form>
                    </motion.div>

                    {/* Contact Links */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-100px' }}
                        variants={staggerContainer}
                        className="space-y-6"
                    >
                        <motion.div variants={fadeInUp} className="space-y-6">
                            <a
                                href="mailto:shantanavkapse73@gmail.com"
                                className="flex items-center gap-6 group glass-card p-6 md:p-8 transition-all duration-300 hover:-translate-y-2"
                            >
                                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.05] group-hover:border-white/[0.1] transition-colors">
                                    <Mail className="w-6 h-6 text-white/80" />
                                </div>
                                <div>
                                    <div className="text-xs font-medium text-muted uppercase tracking-widest mb-2">Email</div>
                                    <div className="text-foreground font-medium group-hover:text-white transition-colors text-lg">shantanavkapse73@gmail.com</div>
                                </div>
                            </a>

                            <a
                                href="https://github.com/shantanavkapse"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-6 group glass-card p-6 md:p-8 transition-all duration-300 hover:-translate-y-2"
                            >
                                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.05] group-hover:border-white/[0.1] transition-colors">
                                    <Github className="w-6 h-6 text-white/80" />
                                </div>
                                <div>
                                    <div className="text-xs font-medium text-muted uppercase tracking-widest mb-2">GitHub</div>
                                    <div className="text-foreground font-medium group-hover:text-white transition-colors text-lg">@shantanavKapse</div>
                                </div>
                            </a>

                            <a
                                href="https://linkedin.com/in/shantanav-kapse"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-6 group glass-card p-6 md:p-8 transition-all duration-300 hover:-translate-y-2"
                            >
                                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.05] group-hover:border-white/[0.1] transition-colors">
                                    <Linkedin className="w-6 h-6 text-white/80" />
                                </div>
                                <div>
                                    <div className="text-xs font-medium text-muted uppercase tracking-widest mb-2">LinkedIn</div>
                                    <div className="text-foreground font-medium group-hover:text-white transition-colors text-lg">shantanav-kapse</div>
                                </div>
                            </a>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
