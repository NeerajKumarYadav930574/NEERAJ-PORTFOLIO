import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Download, Github, Linkedin, Mail, Phone, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { LanyardCard } from '../components/LanyardCard';

/* Primary Landing Page ("Hello, I'm Neeraj Kumar Yadav" + explosive highlight + hanging ID lanyard) */
export function AboutSection({ loaded = true, istTime, repoCount, onOpenContact, onOpenResume }) {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center bg-[#F4F4F1] dark:bg-[#0B0D0A] subtle-canvas-grid pt-[92px] pb-14 sm:pt-[104px] sm:pb-16 overflow-hidden transition-colors duration-300"
    >
      {/* Subtle drifting ambient orbs */}
      <div className="pointer-events-none absolute -top-24 left-[8%] w-[380px] h-[380px] rounded-full bg-[#D9FF2F]/22 dark:bg-[#D9FF2F]/14 blur-[120px] animate-orb-slow" />
      <div className="pointer-events-none absolute bottom-10 right-[6%] w-[420px] h-[420px] rounded-full bg-emerald-400/18 dark:bg-emerald-500/14 blur-[130px] animate-orb-slower" />

      {/* Graceful glowing neon-lime lanyard wire stretching across behind the hanging ID badge */}
      <svg
        viewBox="0 0 1440 280"
        width="100%"
        fill="none"
        preserveAspectRatio="none"
        className="hidden lg:block pointer-events-none absolute top-0 left-0 right-0 w-full h-[200px]"
        aria-hidden="true"
      >
        <path
          d="M 520 -12 C 620 120, 860 165, 1460 95"
          stroke="#D9FF2F"
          strokeWidth="6"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          fill="none"
          style={{ filter: 'drop-shadow(0 0 10px rgba(217,255,47,0.65))' }}
        />
      </svg>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Intro Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Status pill + live IST telemetry */}
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-white/[0.06] border border-black/[0.07] dark:border-white/10 text-[11.5px] font-medium text-[#111310] dark:text-white/90 shadow-sm mb-5">
              <span className="inline-flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 dark:bg-[#D9FF2F] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 dark:bg-[#D9FF2F]" />
                </span>
                Available for internships &amp; collaborations
              </span>
              {istTime && (
                <>
                  <span className="hidden sm:inline w-1 h-1 rounded-full bg-black/20 dark:bg-white/25" />
                  <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.12em] text-[#5A5E57] dark:text-white/60">
                    IN · {istTime} IST
                  </span>
                </>
              )}
              {typeof repoCount === 'number' && (
                <>
                  <span className="hidden md:inline w-1 h-1 rounded-full bg-black/20 dark:bg-white/25" />
                  <span className="hidden md:inline font-mono text-[10px] uppercase tracking-[0.12em] text-[#5A5E57] dark:text-white/60">
                    {repoCount} Repos
                  </span>
                </>
              )}
            </div>

            <h1 className="font-display text-[clamp(2.15rem,4.7vw,3.65rem)] font-medium leading-[1.12] tracking-[-0.035em] text-[#111310] dark:text-white">
              <span className="block font-script text-[1.18em] font-bold text-[#0E4F33] dark:text-[#D9FF2F] leading-[0.95] -mb-1">
                Hello,
              </span>
              <span className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-2 mt-1">
                <span className="whitespace-nowrap">I&apos;m</span>
                {/* Explosive neon-lime spotlight badge around Neeraj Kumar Yadav */}
                <span className="relative inline-block">
                  {/* Radial burst halo */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-x-5 -inset-y-3 rounded-2xl bg-gradient-to-r from-[#D9FF2F]/55 via-emerald-300/35 to-[#D9FF2F]/55 blur-2xl animate-burst-glow -z-10"
                  />
                  {/* Floating neon sparkle bursts */}
                  <Sparkles
                    aria-hidden="true"
                    className="hidden sm:block pointer-events-none absolute -top-4 -right-5 w-5 h-5 text-[#0E4F33] dark:text-[#D9FF2F] animate-pulse"
                    strokeWidth={2.4}
                  />
                  <span
                    aria-hidden="true"
                    className="hidden sm:block pointer-events-none absolute -bottom-2 -left-3 w-2.5 h-2.5 rounded-full bg-[#D9FF2F] shadow-[0_0_12px_rgba(217,255,47,0.95)]"
                  />
                  <span className="lime-highlight whitespace-nowrap">
                    Neeraj Kumar Yadav
                    <span className="inline-block w-[3px] h-[0.78em] bg-[#073822] ml-1.5 align-middle animate-pulse rounded-full" />
                  </span>
                </span>
              </span>
            </h1>

            <p className="mt-4 font-display text-base sm:text-lg text-[#5A5E57] dark:text-white/65 font-medium">
              B.Tech CS Student at VIT Bhopal · Pinnacle Labs Intern · GSSoC &apos;26 Ambassador
            </p>

            <p className="mt-3.5 text-[14.5px] sm:text-[15px] text-[#3F433D] dark:text-white/75 leading-relaxed max-w-xl">
              I build secure, scalable, and intelligent software spanning Full-Stack Web Development, AI/ML &amp; NLP, Cybersecurity, and Fintech. Whether it&apos;s pairing FastAPI with an ESP32 hardware fraud token or crafting clean clinical dashboards, I love turning complex problems into crisp, shipped products.
            </p>

            <p className="mt-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#0E4F33] dark:text-[#D9FF2F] font-semibold">
              &ldquo;{PROFILE.motto}&rdquo;
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenContact}
                className="group inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span className="h-11 px-5 rounded-full bg-[#D9FF2F] text-[#111310] font-semibold text-sm flex items-center group-hover:bg-[#E5FF6E] transition-colors shadow-[0_8px_24px_rgba(217,255,47,0.45)]">
                  Let&apos;s connect
                </span>
                <span className="w-11 h-11 rounded-full bg-[#D9FF2F] text-[#111310] flex items-center justify-center group-hover:translate-x-0.5 transition-transform shadow-[0_8px_24px_rgba(217,255,47,0.38)]">
                  <ArrowRight className="w-4 h-4" strokeWidth={2.4} />
                </span>
              </button>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="h-11 px-4 rounded-full text-sm font-medium text-[#111310] dark:text-white hover:bg-black/[0.05] dark:hover:bg-white/10 inline-flex items-center gap-1.5 transition-colors"
              >
                View GitHub
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenResume}
                className="h-11 px-4 rounded-full text-xs font-mono font-semibold uppercase tracking-wider bg-white/85 dark:bg-white/[0.07] border border-black/[0.08] dark:border-white/12 text-[#111310] dark:text-[#D9FF2F] hover:border-[#0B3B2B] dark:hover:border-[#D9FF2F] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Resume
              </button>
            </div>

            {/* Social icon row */}
            <div className="mt-5 flex items-center gap-2.5">
              {[
                { icon: Github, href: PROFILE.githubUrl, label: 'GitHub' },
                { icon: Linkedin, href: PROFILE.linkedinUrl, label: 'LinkedIn' },
                { icon: Mail, href: `mailto:${PROFILE.email}`, label: 'Email' },
                { icon: Phone, href: `tel:+91${PROFILE.phone}`, label: 'Phone' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/85 dark:bg-white/[0.07] hover:bg-[#111310] dark:hover:bg-[#D9FF2F] hover:text-[#D9FF2F] dark:hover:text-[#111310] border border-black/[0.07] dark:border-white/10 flex items-center justify-center text-[#111310] dark:text-white transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Interactive Hanging ID Lanyard — centered snugly inside viewport */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.72, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center relative"
          >
            {/* Dramatic emerald-lime aura behind the lanyard badge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[340px] rounded-full bg-gradient-to-tr from-[#D9FF2F]/35 via-emerald-400/25 to-[#D9FF2F]/20 blur-[70px] animate-burst-glow"
            />
            <LanyardCard
              name={PROFILE.name}
              role="Web · AI/ML · Fintech"
              portraitUrl={PROFILE.portraitUrl}
              college={PROFILE.college}
            />
          </motion.div>
        </div>
      </div>

      {/* Subtle bottom hairline divider leading into "From Idea to Product." */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-black/12 dark:via-white/12 to-transparent" />
    </section>
  );
}
