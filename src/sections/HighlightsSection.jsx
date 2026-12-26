import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ArrowRight } from 'lucide-react';
import { HIGHLIGHTS } from '../data/portfolioData';

export function HighlightsSection() {
  const [activeHighlight, setActiveHighlight] = useState(0);
  const [hlSpot, setHlSpot] = useState({ x: 50, y: 50, active: false });
  const currentHighlight = HIGHLIGHTS[activeHighlight];

  return (
    <section className="max-w-5xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
      <div
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setHlSpot({
            x: ((e.clientX - rect.left) / rect.width) * 100,
            y: ((e.clientY - rect.top) / rect.height) * 100,
            active: true,
          });
        }}
        onPointerLeave={() => setHlSpot((s) => ({ ...s, active: false }))}
        className="relative rounded-[28px] bg-[#111310] dark:bg-[#131712] text-white px-6 sm:px-10 py-12 sm:py-16 text-center subtle-dark-grid border border-transparent dark:border-white/10 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.24)]"
      >
        {/* Subtle dashed wireframe orbital accent mirroring reference */}
        <div className="pointer-events-none hidden sm:block absolute -top-24 -right-24 w-72 h-72 rounded-full border border-dashed border-[#D9FF2F]/18" />
        <div className="pointer-events-none hidden sm:block absolute -bottom-28 -left-24 w-64 h-64 rounded-full border border-white/[0.06]" />

        {/* Live cursor spotlight */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: hlSpot.active ? 1 : 0,
            background: `radial-gradient(500px circle at ${hlSpot.x}% ${hlSpot.y}%, rgba(217, 255, 47, 0.14), transparent 65%)`,
          }}
        />

        <div className="relative z-10 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#D9FF2F] mb-8">
          <Award className="w-3.5 h-3.5" />
          Verified Highlights
        </div>

        <div className="relative z-10 max-w-3xl mx-auto min-h-[150px] sm:min-h-[170px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentHighlight.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
            >
              <p className="font-display text-2xl sm:text-3xl lg:text-[34px] leading-[1.28] tracking-[-0.02em] font-normal text-white/95">
                &ldquo;{currentHighlight.quote}&rdquo;
              </p>
              <p className="mt-6 font-mono text-[11px] tracking-[0.18em] text-white/45 uppercase">
                {currentHighlight.meta}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Interactive switcher pill tabs */}
        <div className="relative z-10 mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {HIGHLIGHTS.map((h, i) => {
            const isAct = i === activeHighlight;
            return (
              <button
                key={h.id}
                onClick={() => setActiveHighlight(i)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  isAct
                    ? 'bg-[#D9FF2F] text-[#111310] font-semibold shadow-md'
                    : 'bg-white/10 text-white/65 hover:bg-white/20 hover:text-white'
                }`}
              >
                {h.label}
              </button>
            );
          })}
        </div>

        <div className="relative z-10 mt-8">
          <a
            href={currentHighlight.linkUrl}
            target={currentHighlight.linkUrl.startsWith('http') ? '_blank' : undefined}
            rel={currentHighlight.linkUrl.startsWith('http') ? 'noreferrer' : undefined}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#D9FF2F] hover:text-white transition-colors"
          >
            {currentHighlight.linkLabel}
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
