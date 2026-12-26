import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Download, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { LanyardCard } from '../components/LanyardCard';

/* Primary Landing Page — restrained editorial typography pairing Plus Jakarta Sans + Instrument Serif italic */
export function AboutSection({ loaded = true, istTime, repoCount, onOpenContact, onOpenResume }) {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center bg-[#F5F5F2] dark:bg-[#090A09] subtle-canvas-grid pt-[96px] pb-14 sm:pt-[108px] sm:pb-16 overflow-hidden transition-colors duration-300"
    >
      {/* Calm minimal ambient radial tint */}
      <div className="pointer-events-none absolute -top-28 left-[10%] w-[420px] h-[420px] rounded-full bg-[#D4FA2A]/10 dark:bg-[#D4FA2A]/[0.05] blur-[140px]" />

      {/* Clean neon-lime lanyard wire stretching across behind the hanging ID badge */}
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
          stroke="#D4FA2A"
          strokeWidth="5"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          fill="none"
        />
      </svg>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Editorial Intro */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Clean quiet status pill */}
            <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.09] text-[11.5px] font-medium text-[#111310] dark:text-white/85 mb-6">
              <span className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-[#D4FA2A]" />
                Open for internships &amp; projects
              </span>
              {istTime && (
                <>
                  <span className="hidden sm:inline text-black/20 dark:text-white/20">/</span>
                  <span className="hidden sm:inline font-mono text-[10.5px] text-[#555952] dark:text-white/50 tabular-nums">
                    {istTime} IST
                  </span>
                </>
              )}
              {typeof repoCount === 'number' && (
                <>
                  <span className="hidden md:inline text-black/20 dark:text-white/20">/</span>
                  <span className="hidden md:inline font-mono text-[10.5px] text-[#555952] dark:text-white/50">
                    {repoCount} repos
                  </span>
                </>
              )}
            </div>

            <h1 className="font-display text-[clamp(2.4rem,4.9vw,3.9rem)] font-semibold leading-[1.08] tracking-[-0.038em] text-[#0E100D] dark:text-[#F2F3EE]">
              <span className="font-serif italic font-normal text-[1.16em] text-[#0A3825] dark:text-[#D4FA2A] mr-2.5">
                Hello,
              </span>
              <br />
              <span>I&apos;m </span>
              <span className="lime-highlight whitespace-nowrap">
                Neeraj Kumar Yadav
              </span>
            </h1>

            <p className="mt-4 text-[16px] sm:text-[17.5px] text-[#555952] dark:text-white/60 font-medium tracking-[-0.01em]">
              B.Tech CS at VIT Bhopal · Pinnacle Labs Intern · GSSoC &apos;26 Ambassador
            </p>

            <p className="mt-4 text-[15px] text-[#353933] dark:text-white/70 leading-[1.68] max-w-xl">
              I write code for web apps, ML pipelines, and payment security tools. Lately that has meant pairing FastAPI with ESP32 hardware tokens for fraud prevention, and building clinical dashboards that doctors can actually use.
            </p>

            <p className="mt-4 font-serif italic text-xl text-[#0A3825] dark:text-white/70">
              &ldquo;{PROFILE.motto}&rdquo;
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenContact}
                className="group inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span className="h-11 px-5 rounded-full bg-[#D4FA2A] text-[#0E100D] font-semibold text-sm flex items-center group-hover:bg-[#E3FF66] transition-colors">
                  Let&apos;s connect
                </span>
                <span className="w-11 h-11 rounded-full bg-[#D4FA2A] text-[#0E100D] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
                </span>
              </button>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="h-11 px-4 rounded-full text-sm font-medium text-[#0E100D] dark:text-white/90 hover:bg-black/[0.05] dark:hover:bg-white/[0.07] inline-flex items-center gap-1.5 transition-colors"
              >
                GitHub
                <ArrowUpRight className="w-4 h-4 opacity-70" />
              </a>

              <button
                onClick={onOpenResume}
                className="h-11 px-4 rounded-full text-xs font-mono uppercase tracking-[0.1em] bg-white dark:bg-white/[0.05] border border-black/[0.1] dark:border-white/[0.12] text-[#0E100D] dark:text-white/90 hover:border-[#0E100D] dark:hover:border-[#D4FA2A] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Resume
              </button>
            </div>

            {/* Clean monochrome social row */}
            <div className="mt-6 flex items-center gap-2.5">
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
                  className="w-9 h-9 rounded-full bg-white dark:bg-white/[0.05] hover:bg-[#0E100D] dark:hover:bg-[#D4FA2A] hover:text-[#D4FA2A] dark:hover:text-[#0E100D] border border-black/[0.08] dark:border-white/[0.09] flex items-center justify-center text-[#0E100D] dark:text-white/85 transition-colors"
                >
                  <Icon className="w-4 h-4" strokeWidth={1.8} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Hanging ID Lanyard */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <LanyardCard
              name={PROFILE.name}
              role="Web · AI/ML · Fintech"
              portraitUrl={PROFILE.portraitUrl}
              college={PROFILE.college}
            />
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-black/[0.07] dark:bg-white/[0.07]" />
    </section>
  );
}
