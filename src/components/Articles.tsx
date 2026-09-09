'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { BookOpen, ArrowUpRight, Clock, Heart, ExternalLink } from 'lucide-react';
import { DevToArticle } from '@/types/devto';
import { fadeInUp, sectionStagger } from '@/lib/animations';

interface ArticlesProps {
  articles: DevToArticle[];
  username?: string;
}

function ArticleCard({
  article,
  index,
}: {
  article: DevToArticle;
  index: number;
}) {
  return (
    <motion.article
      variants={fadeInUp}
      className="glass-card overflow-hidden group flex flex-col justify-between hover:border-white/15 transition-all duration-300"
    >
      <a
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col h-full focus:outline-none focus:ring-2 focus:ring-emerald-400/50 rounded-2xl"
      >
        {/* Cover banner or stylized fallback */}
        <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-slate-900 via-[#131722] to-slate-900 border-b border-white/[0.06]">
          {article.cover_image ? (
            <Image
              src={article.cover_image}
              alt={article.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              unoptimized
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center relative">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent" />
              <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-emerald-400 mb-2 group-hover:scale-110 transition-transform">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-mono text-slate-400 tracking-wider uppercase">
                Article #{String(index + 1).padStart(2, '0')}
              </span>
            </div>
          )}

          {/* Read time floating pill */}
          <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 flex items-center gap-1.5 text-[11px] font-mono text-slate-300">
            <Clock className="w-3 h-3 text-emerald-400" />
            <span>{article.reading_time_minutes} min read</span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 flex flex-col flex-1 justify-between">
          <div>
            {/* Meta Row: Date & Reactions */}
            <div className="flex items-center justify-between gap-3 text-xs text-slate-400/80 mb-3 font-mono">
              <span>{article.readable_publish_date}</span>
              {article.public_reactions_count > 0 && (
                <span className="inline-flex items-center gap-1 text-emerald-400">
                  <Heart className="w-3.5 h-3.5 fill-emerald-500/20 text-emerald-400" />
                  {article.public_reactions_count} reactions
                </span>
              )}
            </div>

            {/* Title */}
            <h3 className="font-display text-base md:text-lg font-semibold text-white group-hover:text-emerald-400 transition-colors line-clamp-2 mb-3">
              {article.title}
            </h3>

            {/* Description / Summary */}
            <p className="text-xs md:text-sm text-slate-400 leading-relaxed line-clamp-3 mb-5">
              {article.description}
            </p>

            {/* Tags */}
            {article.tag_list && article.tag_list.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-6">
                {article.tag_list.slice(0, 4).map((tag) => (
                  <span key={tag} className="tag font-mono text-[10px]">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Card Footer: CTA */}
          <div className="flex items-center justify-between pt-4 border-t border-white/[0.06] text-xs font-medium text-slate-400 group-hover:text-emerald-400 transition-colors">
            <span className="inline-flex items-center gap-1">
              Read on Dev.to
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
            <span className="text-[10px] font-mono text-slate-500 group-hover:text-slate-300">
              dev.to ↗
            </span>
          </div>
        </div>
      </a>
    </motion.article>
  );
}

export default function Articles({
  articles,
  username = 'shantanavkapse73',
}: ArticlesProps) {
  const displayArticles = articles.slice(0, 4);

  return (
    <section id="articles" className="section-dark relative py-24 md:py-32 px-6 md:px-10">
      {/* Ambient glow */}
      <div className="ambient-glow bg-violet-500/8 w-[600px] h-[600px] top-0 left-0" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionStagger}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
        >
          <div>
            <motion.p
              variants={fadeInUp}
              className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-400/70 mb-3"
            >
              Writing & Research
            </motion.p>
            <motion.h2
              variants={fadeInUp}
              className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white mb-3"
            >
              Articles & Insights
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-[15px] text-slate-400 leading-relaxed max-w-xl"
            >
              Thoughts on multi-agent architectures, low-latency streaming systems, and frontier AI engineering. Published on Dev.to.
            </motion.p>
          </div>

          <motion.div variants={fadeInUp}>
            <a
              href={`https://dev.to/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-mono text-slate-300 hover:text-white transition-all group"
            >
              <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
              Follow on Dev.to
              <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-slate-300 transition-colors" />
            </a>
          </motion.div>
        </motion.div>

        {/* Articles Grid (Latest 4) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionStagger}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
        >
          {displayArticles.map((article, index) => (
            <ArticleCard key={article.id} article={article} index={index} />
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center pt-4"
        >
          <a
            href={`https://dev.to/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-emerald-400 transition-colors py-2 px-4 rounded-xl border border-white/[0.06] hover:border-emerald-500/30 bg-white/[0.02] hover:bg-emerald-500/[0.04]"
          >
            Explore all articles on Dev.to
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

