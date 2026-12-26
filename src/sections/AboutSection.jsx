import React from 'react';
import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { LanyardCard } from '../components/LanyardCard';

export function AboutSection({ onOpenContact }) {
  return (
    <section
      id="about"
      className="relative bg-[#F4F4F1] dark:bg-[#0B0D0A] pt-16 sm:pt-24 pb-16 sm:pb-20 overflow-hidden transition-colors duration-300"
    >
      <svg
        viewBox="0 0 1000 340"
        width="100%"
        fill="none"
        preserveAspectRatio="none"
        className="hidden md:block pointer-events-none absolute top-0 left-0 right-0 w-full h-[220px] sm:h-[270px]"
        aria-hidden="true"
      >
        <path
          d="M 500 0 C 500 96, 292 220, 264 120 C 243 45, 354 55, 389 165 C 430 285, 639 250, 1005 210"
          stroke="#D9FF2F"
          strokeWidth="6"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="butt"
          fill="none"
          style={{ filter: 'drop-shadow(0 0 7px rgba(217,255,47,0.45))' }}
        />
      </svg>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left About Bio */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-white/[0.06] border border-black/[0.06] dark:border-white/10 text-xs font-medium text-[#111310] dark:text-white/90 shadow-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-[#D9FF2F] animate-pulse" />
              Available for internships &amp; collaborations
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-medium leading-[1.06] tracking-[-0.035em] text-[#111310] dark:text-white">
              Hello,
              <br />
              I&apos;m{' '}
              <span className="lime-highlight">
                Neeraj Kumar Yadav
                <span className="inline-block w-[3px] h-[0.82em] bg-[#111310] dark:bg-[#D9FF2F] ml-1 align-middle animate-pulse" />
              </span>
            </h2>

            <p className="mt-4 font-display text-lg sm:text-xl text-[#5A5E57] dark:text-white/60 font-medium">
              B.Tech CS Student at VIT Bhopal · Pinnacle Labs Intern · GSSoC &apos;26 Ambassador
            </p>

            <p className="mt-5 text-[15.5px] text-[#3F433D] dark:text-white/75 leading-relaxed max-w-xl">
              I build secure, scalable, and intelligent software spanning Full-Stack Web Development, AI/ML &amp; NLP, Cybersecurity, and Fintech. Whether it&apos;s pairing FastAPI with an ESP32 hardware fraud token or crafting clean clinical dashboards, I love turning complex problems into crisp, shipped products.
            </p>

            <p className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-[#0E4F33] dark:text-[#D9FF2F] font-semibold">
              &ldquo;{PROFILE.motto}&rdquo;
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenContact}
                className="group inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span className="h-11 px-5 rounded-full bg-[#D9FF2F] text-[#111310] font-semibold text-sm flex items-center group-hover:bg-[#E5FF6E] transition-colors">
                  Let&apos;s connect
                </span>
                <span className="w-11 h-11 rounded-full bg-[#D9FF2F] text-[#111310] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-4 h-4" strokeWidth={2.4} />
                </span>
              </button>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="h-11 px-5 rounded-full text-sm font-medium text-[#111310] dark:text-white hover:bg-black/[0.05] dark:hover:bg-white/10 inline-flex items-center gap-2 transition-colors"
              >
                View GitHub
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Social icon row */}
            <div className="mt-7 flex items-center gap-3">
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
                  className="w-10 h-10 rounded-full bg-white/80 dark:bg-white/[0.07] hover:bg-[#111310] dark:hover:bg-[#D9FF2F] hover:text-[#D9FF2F] dark:hover:text-[#111310] border border-black/[0.07] dark:border-white/10 flex items-center justify-center text-[#111310] dark:text-white transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Interactive Hanging ID Lanyard with Neeraj's Studio Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <LanyardCard
              name={PROFILE.name}
              role="Web · AI/ML · Fintech"
              portraitUrl={PROFILE.portraitUrl}
              college={PROFILE.college}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
