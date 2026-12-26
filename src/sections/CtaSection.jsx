import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const CTA_WORDS = ['BUILD IT.', 'SHIP IT.', 'SOLVE IT.'];

export function CtaSection({ onOpenContact }) {
  const [ctaWordIdx, setCtaWordIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCtaWordIdx((i) => (i + 1) % CTA_WORDS.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="contact" className="max-w-5xl mx-auto px-5 sm:px-8 pt-4 pb-10">
      <div className="relative rounded-[28px] bg-[#111310] dark:bg-[#131712] text-white px-6 sm:px-10 py-12 sm:py-16 text-center subtle-dark-grid border border-transparent dark:border-white/10 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.24)]">
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[180px] bg-[#D9FF2F]/12 blur-[90px] rounded-full" />

        <div className="pointer-events-none hidden sm:block absolute -top-20 -left-20 w-64 h-64 rounded-full border border-dashed border-[#D9FF2F]/16" />
        <div className="pointer-events-none hidden sm:block absolute -bottom-24 -right-20 w-72 h-72 rounded-full border border-white/[0.06]" />

        <div className="relative z-10 inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white text-[#111310] text-xs font-medium shadow-md mb-5">
          <span className="flex -space-x-1.5">
            <span className="w-4 h-4 rounded-full bg-[#0B3B2B] border border-white" />
            <span className="w-4 h-4 rounded-full bg-[#D9FF2F] border border-white" />
          </span>
          <span>Open for internships &amp; projects</span>
        </div>

        <h2 className="relative z-10 font-display font-bold uppercase text-[clamp(2.2rem,5.4vw,4.3rem)] leading-[0.96] tracking-[-0.04em]">
          HAVE AN IDEA?
          <br />
          <span className="text-white">LET&apos;S </span>
          <span className="text-[#D9FF2F] inline-block min-w-[4.5ch] text-left sm:text-center relative">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={CTA_WORDS[ctaWordIdx]}
                initial={{ opacity: 0.15, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
                style={{ textShadow: '0 0 36px rgba(217,255,47,0.35)' }}
              >
                {CTA_WORDS[ctaWordIdx]}
              </motion.span>
            </AnimatePresence>
          </span>
        </h2>

        <p className="relative z-10 mt-5 text-sm text-white/60 max-w-md mx-auto leading-relaxed">
          Whether you&apos;re hiring an intern, building a hackathon MVP, or collaborating on open source—I reply within 24 hours.
        </p>

        <div className="relative z-10 mt-7 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={onOpenContact}
            className="group inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span className="h-11 px-6 rounded-full bg-[#D9FF2F] text-[#111310] font-semibold text-sm flex items-center lime-glow group-hover:bg-[#E5FF6E] transition-colors">
              Get in touch
            </span>
            <span className="w-11 h-11 rounded-full bg-[#D9FF2F] text-[#111310] flex items-center justify-center lime-glow group-hover:translate-x-0.5 transition-transform">
              <ArrowRight className="w-4 h-4" strokeWidth={2.4} />
            </span>
          </button>

          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-[#D9FF2F] transition-colors font-medium"
          >
            Send an email
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
