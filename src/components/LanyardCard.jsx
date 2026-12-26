import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BrandMark } from './BrandMark';

/* Signature interactive 3D hanging ID lanyard card featuring Neeraj's custom studio portrait */
export function LanyardCard({ name, role, portraitUrl, college }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative flex flex-col items-center justify-start pt-4 select-none">
      <motion.div
        initial={{ rotate: -5 }}
        animate={{ rotate: [-4, 3.5, -2.5, 4, -4] }}
        transition={{ repeat: Infinity, duration: 9, ease: 'easeInOut' }}
        whileHover={{ rotate: 0, scale: 1.03 }}
        style={{ transformOrigin: 'top center' }}
        className="relative flex flex-col items-center cursor-grab active:cursor-grabbing"
      >
        {/* Metallic ring hooked onto lime thread */}
        <div className="w-5 h-5 rounded-full border-[3px] border-neutral-300 bg-neutral-100/80 shadow-md z-20 -mb-2" />

        {/* Black fabric strap */}
        <div className="relative z-10 w-9 h-20 bg-gradient-to-b from-[#1A1D18] via-[#111310] to-[#0A0B0A] rounded-b-lg shadow-[0_12px_24px_rgba(0,0,0,0.28)] flex flex-col items-center justify-center border-x border-white/10">
          <BrandMark className="w-4 h-4 text-white/85" />
          <span className="mt-1 font-mono text-[6px] tracking-[0.2em] text-white/50 rotate-90">
            DEV
          </span>
        </div>

        {/* Silver clasp */}
        <div className="w-6 h-5 -mt-1 z-20 rounded-sm bg-gradient-to-b from-neutral-200 via-neutral-400 to-neutral-200 shadow border border-neutral-400/60" />

        {/* Glossy acrylic ID badge framing Neeraj's studio portrait over animated emerald-lime rim */}
        <div className="relative -mt-1.5 w-[250px] sm:w-[280px] aspect-[3/4] rounded-[22px] p-2 bg-white/40 dark:bg-white/10 backdrop-blur-md border border-white/80 dark:border-white/20 shadow-[0_28px_60px_rgba(11,59,43,0.34),0_8px_18px_rgba(0,0,0,0.16)] dark:shadow-[0_28px_70px_rgba(217,255,47,0.18),0_12px_28px_rgba(0,0,0,0.6)] overflow-hidden">
          <div className="relative w-full h-full rounded-[16px] lanyard-aura overflow-hidden flex flex-col justify-between">
            {/* Slot punch notch */}
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-30 w-10 h-1.5 rounded-full bg-black/55 border border-white/25" />

            {/* Full-bleed crisp portrait photo with subtle emerald-lime bottom blend */}
            {!imgError && portraitUrl ? (
              <img
                src={portraitUrl}
                alt={name}
                onError={() => setImgError(true)}
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <BrandMark className="w-14 h-14 text-[#D9FF2F] mb-2" />
                <span className="font-display font-bold text-2xl tracking-tight">NKY</span>
              </div>
            )}

            {/* Emerald-lime atmospheric rim tint */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0B3B2B]/55 via-transparent to-[#D9FF2F]/22 mix-blend-screen" />

            {/* Bottom badge caption bar */}
            <div className="relative z-20 mt-auto px-4 py-3.5 bg-gradient-to-t from-black/95 via-black/70 to-transparent text-white">
              <p className="font-display font-semibold text-base leading-tight">{name}</p>
              <p className="text-[11px] text-[#D9FF2F] font-mono tracking-wide mt-0.5 truncate">
                {role}
              </p>
              <div className="mt-2 pt-2 border-t border-white/15 flex items-center justify-between text-[10px] font-mono text-white/75">
                <span>{college}</span>
                <span className="text-[#D9FF2F] flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D9FF2F] animate-pulse" />
                  INDIA
                </span>
              </div>
            </div>

            {/* Diagonal glossy specular sheen */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/12 to-transparent z-20" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
