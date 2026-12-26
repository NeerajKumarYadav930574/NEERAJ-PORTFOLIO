import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Sparkles,
  Code2,
  Terminal,
  Cpu,
  ShieldCheck,
} from 'lucide-react';
import { HERO_STRIP, PROJECTS } from '../data/portfolioData';

const TRUST_ITEMS = [
  { label: 'VIT Bhopal', icon: GraduationCap },
  { label: "GSSoC '26", icon: Sparkles },
  { label: 'Pinnacle Labs', icon: Code2 },
  { label: 'HackerRank', icon: Terminal },
  { label: 'ESP32 IoT', icon: Cpu },
  { label: 'AI / Security', icon: ShieldCheck },
];

/* Signature "From Idea to Product." showcase band flowing right after the editorial portrait intro */
export function IdeaShowcaseSection({ onOpenContact, onSelectProject }) {
  return (
    <section
      id="idea"
      className="relative py-16 sm:py-24 lg:py-28 overflow-hidden bg-[#F4F4F1] dark:bg-[#0B0D0A] transition-colors duration-300"
    >
      <div className="relative z-10 max-w-5xl mx-auto px-5 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-medium text-[clamp(3rem,8vw,6.4rem)] leading-[0.96] tracking-[-0.045em] text-[#111310] dark:text-white"
        >
          From Idea
          <br />
          to <span className="lime-highlight">Product.</span>
        </motion.h2>
      </div>

      {/* Full-width edge-faded horizontal project mockup showcase strip */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mt-10 sm:mt-14 edge-fade overflow-hidden py-4"
      >
        <div className="animate-marquee gap-4 sm:gap-5 px-4">
          {[...HERO_STRIP, ...HERO_STRIP].map((card, i) => (
            <div
              key={`${card.label}-${i}`}
              onClick={() => {
                const found = PROJECTS.find((p) =>
                  p.title.toLowerCase().includes(card.label.toLowerCase().split(' ')[0])
                );
                if (found) onSelectProject(found);
              }}
              className="group relative shrink-0 w-[235px] sm:w-[275px] aspect-[4/3] rounded-2xl overflow-hidden shadow-[0_14px_34px_rgba(17,19,16,0.12)] dark:shadow-[0_18px_40px_rgba(0,0,0,0.55)] border border-black/[0.06] dark:border-white/10 bg-white dark:bg-[#151914] cursor-pointer transition-transform duration-300 hover:-translate-y-1.5"
            >
              <img
                src={card.img}
                alt={card.label}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-between text-white text-xs font-medium">
                <span>{card.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#D9FF2F]" />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Centered subtitle & dual CTA row */}
      <div className="relative z-10 max-w-xl mx-auto px-5 text-center mt-8 sm:mt-10">
        <p className="text-[15px] sm:text-[16.5px] text-[#5A5E57] dark:text-white/65 leading-relaxed">
          Full-stack web apps, AI/ML dashboards, and real-time fintech fraud engines—designed with craft and shipped live.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={onOpenContact}
            className="group inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span className="h-12 px-6 rounded-full bg-[#D9FF2F] text-[#111310] font-semibold text-sm flex items-center shadow-[0_10px_28px_rgba(217,255,47,0.38)] group-hover:bg-[#E5FF6E] transition-colors">
              Start a project
            </span>
            <span className="w-12 h-12 rounded-full bg-[#D9FF2F] text-[#111310] flex items-center justify-center shadow-[0_10px_28px_rgba(217,255,47,0.32)] group-hover:translate-x-0.5 group-hover:bg-[#E5FF6E] transition-all">
              <ArrowRight className="w-4 h-4" strokeWidth={2.4} />
            </span>
          </button>

          <a
            href="#work"
            className="h-12 px-5 rounded-full text-sm font-medium text-[#111310] dark:text-white hover:bg-black/[0.05] dark:hover:bg-white/10 inline-flex items-center gap-2 transition-colors"
          >
            Explore case studies
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Subtle ecosystem / credentials strip */}
      <div className="relative z-10 max-w-5xl mx-auto px-5 mt-16 sm:mt-20">
        <p className="text-center font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#5A5E57]/80 dark:text-white/45 mb-6">
          Experience, Community &amp; Core Focus
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-9 gap-y-4 opacity-65 hover:opacity-100 transition-opacity">
          {TRUST_ITEMS.map(({ label, icon: Icon }) => (
            <div
              key={label}
              className="flex items-center gap-2 text-[#111310] dark:text-white/85 font-display font-semibold text-[15px] tracking-tight"
            >
              <Icon className="w-4 h-4 dark:text-[#D9FF2F]" strokeWidth={2} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
