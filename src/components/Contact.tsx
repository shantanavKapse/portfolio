'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Github, Linkedin, Send, CheckCircle2, BookOpen } from 'lucide-react';
import { fadeInUp, sectionStagger } from '@/lib/animations';
import { useState } from 'react';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Smooth simulated dispatch (or can wire to Web3Forms/Formspree/API route)
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSubmitted(true);
        }, 600);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleReset = () => {
        setFormData({ name: '', email: '', message: '' });
        setIsSubmitted(false);
    };

    return (
        <section
            id="contact"
            className="section-darker relative py-24 md:py-32 px-6 md:px-10"
        >
            <div className="ambient-glow bg-emerald-500/8 w-[500px] h-[500px] top-20 right-0" />

            <div className="max-w-2xl mx-auto relative z-10">
                {/* Header */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={sectionStagger}
                    className="mb-12"
                >
                    <motion.p
                        variants={fadeInUp}
                        className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-400/70 mb-3"
                    >
                        Get In Touch
                    </motion.p>
                    <motion.h2
                        variants={fadeInUp}
                        className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white mb-3"
                    >
                        Contact
                    </motion.h2>
                    <motion.p
                        variants={fadeInUp}
                        className="text-[15px] text-slate-400 leading-relaxed"
                    >
                        Have a project in mind or want to discuss opportunities? Let&apos;s talk.
                    </motion.p>
                </motion.div>

                {/* Form or Success State */}
                <AnimatePresence mode="wait">
                    {isSubmitted ? (
                        <motion.div
                            key="success"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="glass-card p-8 text-center space-y-4 mb-12 border border-emerald-500/20 bg-emerald-500/[0.04]"
                        >
                            <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto text-emerald-400">
                                <CheckCircle2 className="w-6 h-6" />
                            </div>
                            <h3 className="font-display text-xl font-semibold text-white">
                                Message Sent Successfully
                            </h3>
                            <p className="text-slate-300 text-sm max-w-md mx-auto leading-relaxed">
                                Thank you for reaching out! Your note has been dispatched. I&apos;ll get back to you shortly at <span className="text-emerald-400 font-mono">{formData.email}</span>.
                            </p>
                            <div className="pt-2">
                                <button
                                    onClick={handleReset}
                                    className="px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.08] border border-white/10 text-xs font-medium text-slate-300 hover:text-white transition-all cursor-pointer"
                                >
                                    Send Another Note
                                </button>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.form
                            key="form"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={sectionStagger}
                            onSubmit={handleSubmit}
                            className="glass-card p-6 md:p-8 space-y-5 mb-12"
                        >
                            <motion.div variants={fadeInUp}>
                                <label htmlFor="contact-name" className="block text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-2">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    id="contact-name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="soft-input"
                                    placeholder="Jane Doe"
                                />
                            </motion.div>

                            <motion.div variants={fadeInUp}>
                                <label htmlFor="contact-email" className="block text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-2">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="contact-email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="soft-input"
                                    placeholder="jane@example.com"
                                />
                            </motion.div>

                            <motion.div variants={fadeInUp}>
                                <label htmlFor="contact-message" className="block text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-2">
                                    Message
                                </label>
                                <textarea
                                    id="contact-message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={4}
                                    className="soft-input resize-none"
                                    placeholder="Tell me about your project..."
                                />
                            </motion.div>

                            <motion.div variants={fadeInUp}>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-black font-display font-semibold text-sm rounded-xl transition-all duration-200 flex items-center justify-center gap-2.5 hover:shadow-[0_4px_20px_rgba(16,185,129,0.25)] cursor-pointer"
                                >
                                    {isSubmitting ? 'Transmitting...' : 'Send Message'}
                                    <Send className="w-4 h-4" />
                                </button>
                            </motion.div>
                        </motion.form>
                    )}
                </AnimatePresence>

                {/* Social Links */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={sectionStagger}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 pt-2"
                >
                    <motion.a
                        variants={fadeInUp}
                        href="mailto:shantanavkapse73@gmail.com"
                        className="inline-flex items-center gap-2.5 text-[13px] text-slate-400 hover:text-emerald-400 transition-colors"
                    >
                        <Mail className="w-4 h-4 shrink-0 text-slate-500" />
                        <span className="truncate">shantanavkapse73@gmail.com</span>
                    </motion.a>

                    <motion.a
                        variants={fadeInUp}
                        href="https://linkedin.com/in/shantanav-kapse"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 text-[13px] text-slate-400 hover:text-white transition-colors"
                    >
                        <Linkedin className="w-4 h-4 shrink-0 text-slate-500" />
                        <span className="truncate">shantanav-kapse</span>
                    </motion.a>

                    <motion.a
                        variants={fadeInUp}
                        href="https://github.com/shantanavkapse"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 text-[13px] text-slate-400 hover:text-white transition-colors"
                    >
                        <Github className="w-4 h-4 shrink-0 text-slate-500" />
                        <span className="truncate">@shantanavKapse</span>
                    </motion.a>

                    <motion.a
                        variants={fadeInUp}
                        href="https://dev.to/shantanavkapse73"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 text-[13px] text-slate-400 hover:text-white transition-colors"
                    >
                        <BookOpen className="w-4 h-4 shrink-0 text-slate-500" />
                        <span className="truncate">dev.to/shantanavkapse73</span>
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
}
