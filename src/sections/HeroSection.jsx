import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';

/* Full-viewport editorial landing hero sized fluidly for mobile, tablet, laptop, desktop & ultrawide */
export function HeroSection({
  loaded,
  istTime,
  repoCount,
  onOpenContact,
  onOpenResume,
}) {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] lg:h-[100svh] lg:min-h-[600px] lg:max-h-[1040px] flex flex-col justify-between overflow-hidden bg-[#F4F4F1] dark:bg-[#0B0D0A] subtle-canvas-grid pt-[86px] sm:pt-[96px] lg:pt-[94px] transition-colors duration-300"
    >
      {/* Subtle drifting ambient orbs */}
      <div className="pointer-events-none absolute -top-24 left-[8%] w-[380px] h-[380px] rounded-full bg-[#D9FF2F]/18 dark:bg-[#D9FF2F]/10 blur-[120px] animate-orb-slow" />
      <div className="pointer-events-none absolute top-20 right-[6%] w-[440px] h-[440px] rounded-full bg-emerald-400/14 dark:bg-emerald-500/12 blur-[130px] animate-orb-slower" />

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 flex-1 flex flex-col justify-between">
        {/* Top live status pill + Giant editorial headline layered behind portrait */}
        <div className="relative z-10 flex flex-col items-start pt-1 sm:pt-3 lg:pt-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.4 }}
            className="inline-flex flex-wrap items-center gap-2 sm:gap-2.5 px-3 py-1.5 rounded-full bg-white/85 dark:bg-white/[0.06] backdrop-blur-md border border-black/[0.07] dark:border-white/10 text-[10px] sm:text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#3F433D] dark:text-white/75 shadow-sm mb-3 sm:mb-5"
          >
            <span className="inline-flex items-center gap-1.5 text-[#0B3B2B] dark:text-[#D9FF2F] font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 dark:bg-[#D9FF2F] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 dark:bg-[#D9FF2F]" />
              </span>
              Open to work
            </span>
            <span className="w-1 h-1 rounded-full bg-black/20 dark:bg-white/25" />
            <span>IN · {istTime || '--:--:--'} IST</span>
            <span className="hidden sm:inline w-1 h-1 rounded-full bg-black/20 dark:bg-white/25" />
            <span className="hidden sm:inline">{repoCount} Public Repos</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-extrabold uppercase text-[clamp(2.65rem,11.8vw,4.6rem)] sm:text-[clamp(3.6rem,9.2vw,5.4rem)] lg:text-[clamp(4.1rem,8.4vw,7.4rem)] xl:text-[clamp(5rem,8vw,8.2rem)] leading-[0.9] tracking-[-0.045em] text-[#111310] dark:text-[#F4F4F1] select-none max-w-[92vw] lg:max-w-[78%]"
          >
            <span className="block">HI, I&apos;M</span>
            <span className="block text-[#1D221B] dark:text-white/95">
              NEERAJ{' '}
              <span className="text-[#0E4F33] dark:text-[#D9FF2F]">YADAV</span>
            </span>
          </motion.h1>
        </div>

        {/* Lower-left Editorial Tagline + CTAs (always above the fold across devices) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.6, delay: 0.14 }}
          className="relative z-30 max-w-[430px] pt-5 sm:pt-6 pb-4 sm:pb-6 lg:pb-10 xl:pb-12"
        >
          <p className="font-display text-[22px] sm:text-[26px] lg:text-[28px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#111310] dark:text-white">
            Making complex systems
            <br className="hidden sm:inline" /> feel simple.
          </p>
          <p className="mt-2.5 sm:mt-3 text-[13.5px] sm:text-[14.5px] lg:text-[15px] text-[#5A5E57] dark:text-white/65 leading-relaxed max-w-sm">
            Building full-stack web apps, AI/ML platforms, and fintech fraud-detection systems—turning raw ideas into clean, shipped products.
          </p>

          <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
            <a
              href="#work"
              className="h-10 sm:h-11 px-4 sm:px-5 rounded-xl bg-[#111310] dark:bg-[#D9FF2F] text-white dark:text-[#111310] hover:bg-[#0B3B2B] dark:hover:bg-[#E5FF6E] text-[13px] sm:text-sm font-semibold inline-flex items-center gap-1.5 shadow-[0_10px_24px_rgba(17,19,16,0.18)] transition-colors"
            >
              View my work
              <ArrowDown className="w-4 h-4" />
            </a>

            <button
              onClick={onOpenContact}
              className="h-10 sm:h-11 px-3.5 sm:px-4 rounded-xl text-[13px] sm:text-sm font-semibold text-[#111310] dark:text-white hover:bg-black/[0.06] dark:hover:bg-white/10 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              Get in touch
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenResume}
              className="h-10 sm:h-11 px-3.5 sm:px-4 rounded-xl text-[11px] sm:text-xs font-mono font-semibold uppercase tracking-wider bg-white/85 dark:bg-white/[0.07] border border-black/[0.08] dark:border-white/12 text-[#111310] dark:text-[#D9FF2F] hover:border-[#0B3B2B] dark:hover:border-[#D9FF2F] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Resume
            </button>
          </div>
        </motion.div>

        {/* Transparent Cutout Portrait — centered flush at bottom on mobile/tablet, anchored bottom-right overlapping giant text on laptop/desktop */}
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.98 }}
          animate={loaded ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 32, scale: 0.98 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:absolute lg:bottom-0 lg:right-[-1%] xl:right-[1%] z-20 flex justify-center lg:justify-end items-end pointer-events-none select-none mt-auto"
        >
          {/* Subtle studio backlight halo behind dark blazer so silhouette pops cleanly in Dark Mode */}
          <div className="hidden dark:block absolute bottom-[12%] right-[14%] w-[62%] h-[68%] rounded-full bg-gradient-to-tr from-[#0E4F33]/55 via-[#D9FF2F]/18 to-emerald-400/20 blur-[80px]" />

          <img
            src="/images/neeraj-hero-cutout.png?v=2"
            alt="Neeraj Kumar Yadav"
            className="relative block w-auto max-w-[92vw] sm:max-w-[70vw] lg:max-w-[54vw] xl:max-w-[52vw] h-[36svh] min-h-[250px] sm:h-[44svh] lg:h-[min(78svh,680px)] xl:h-[min(82svh,760px)] object-contain object-bottom drop-shadow-[0_18px_40px_rgba(17,19,16,0.14)] dark:drop-shadow-[0_24px_56px_rgba(0,0,0,0.6)]"
          />
        </motion.div>
      </div>

      {/* Crisp bottom hairline divider leading into "From Idea to Product." */}
      <div className="relative z-30 h-px w-full bg-gradient-to-r from-transparent via-black/15 dark:via-white/15 to-transparent" />
    </section>
  );
}
