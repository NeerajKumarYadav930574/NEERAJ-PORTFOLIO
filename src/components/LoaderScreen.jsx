import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Cpu, ShieldCheck, Terminal, Globe, Database } from 'lucide-react';
import { BrandMark } from './BrandMark';

/* Signature architectural loader inspired by reference v1_loader:
   flowing wireframe contours + floating tech icons + Figma bounding-box handles
   + glowing neon-lime handwritten "Neeraj Yadav" signature + razor-sharp "Portfolio" reveal */
export function LoaderScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('writing'); // 'writing' -> 'locked' -> 'exit' -> 'done'
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setPhase('done');
      onCompleteRef.current?.();
      return;
    }

    document.body.style.overflow = 'hidden';

    const start = performance.now();
    const duration = 2200;
    let raf = 0;
    let t1 = 0;
    let t2 = 0;
    let cancelled = false;

    const tick = (now) => {
      if (cancelled) return;
      const elapsed = Math.max(0, now - start);
      const t = Math.min(1, Math.max(0, elapsed / duration));
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t >= 0.48) {
        setPhase((p) => (p === 'writing' ? 'locked' : p));
      }

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        t1 = window.setTimeout(() => {
          if (cancelled) return;
          setPhase('exit');
          document.body.style.overflow = '';
          onCompleteRef.current?.();
          t2 = window.setTimeout(() => {
            if (cancelled) return;
            setPhase('done');
          }, 760);
        }, 280);
      }
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      document.body.style.overflow = '';
    };
  }, []);

  if (phase === 'done') return null;

  const floatingIcons = [
    { Icon: Code2, className: 'top-[14%] left-[12%] text-[#D9FF2F]/55 rotate-[-12deg]', d: 0 },
    { Icon: Terminal, className: 'top-[16%] right-[14%] text-white/30 rotate-[8deg]', d: 0.2 },
    { Icon: ShieldCheck, className: 'bottom-[24%] left-[9%] text-white/28 rotate-[10deg]', d: 0.35 },
    { Icon: Cpu, className: 'bottom-[22%] right-[12%] text-[#D9FF2F]/45 rotate-[-8deg]', d: 0.15 },
    { Icon: Database, className: 'top-[46%] left-[5%] text-white/22 rotate-[-6deg]', d: 0.4 },
    { Icon: Globe, className: 'top-[42%] right-[6%] text-white/25 rotate-[12deg]', d: 0.25 },
  ];

  // Generate 16 flowing parallel wireframe contour lines matching v1_loader
  const waves = Array.from({ length: 16 }, (_, i) => {
    const y0 = 120 + i * 28;
    return `M -60 ${y0 + 180} C 280 ${y0 - 110}, 580 ${y0 + 230}, 980 ${y0 - 60} S 1340 ${y0 + 90}, 1520 ${y0 - 170}`;
  });

  return (
    <AnimatePresence>
      <motion.div
        key="signature-loader"
        initial={{ opacity: 1 }}
        animate={phase === 'exit' ? { y: '-100%' } : { y: '0%' }}
        transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
        className={`fixed inset-0 z-[100] bg-[#080A08] text-white overflow-hidden select-none ${
          phase === 'exit' ? 'pointer-events-none' : ''
        }`}
        aria-label="Loading portfolio"
      >
        {/* Subtle bottom neon-lime lip gliding up during reveal */}
        {phase === 'exit' && (
          <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#D9FF2F] shadow-[0_0_28px_rgba(217,255,47,0.95)]" />
        )}

        {/* Flowing parallel wireframe wave contours */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.22]"
          aria-hidden="true"
        >
          {waves.map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              stroke={i % 5 === 0 ? '#D9FF2F' : '#8A948A'}
              strokeWidth={i % 5 === 0 ? '0.85' : '0.55'}
              opacity={i % 5 === 0 ? 0.55 : 0.4}
            />
          ))}
        </svg>

        {/* Ambient emerald-lime aura behind the centerpiece */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[300px] rounded-full bg-gradient-to-tr from-[#0B3B2B]/55 via-[#D9FF2F]/14 to-emerald-500/20 blur-[110px]" />

        {/* Subtle decorative wireframe sphere on the right matching f_02.jpg */}
        <div className="pointer-events-none hidden sm:block absolute top-1/2 right-[-6%] lg:right-[4%] -translate-y-1/2 w-[340px] h-[340px] rounded-full border border-[#D9FF2F]/15 shadow-[inset_0_0_60px_rgba(217,255,47,0.06)]">
          <div className="absolute inset-5 rounded-full border border-dashed border-white/10 animate-[spin_28s_linear_infinite]" />
          <div className="absolute inset-12 rounded-full border border-[#D9FF2F]/12" />
        </div>

        {/* Floating muted developer icons */}
        {floatingIcons.map(({ Icon, className, d }, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
            transition={{
              opacity: { delay: d, duration: 0.5 },
              scale: { delay: d, duration: 0.5 },
              y: { repeat: Infinity, duration: 4.5 + i * 0.4, ease: 'easeInOut' },
            }}
            className={`hidden sm:flex pointer-events-none absolute w-11 h-11 rounded-2xl bg-white/[0.03] border border-white/[0.08] items-center justify-center backdrop-blur-sm ${className}`}
          >
            <Icon className="w-5 h-5" strokeWidth={1.6} />
          </motion.div>
        ))}

        {/* Top subtle bar */}
        <div className="relative z-10 flex items-center justify-between px-6 sm:px-10 pt-6 sm:pt-8">
          <div className="flex items-center gap-2.5 text-white">
            <BrandMark className="w-5 h-5 text-[#D9FF2F]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/70">
              Neeraj.dev
            </span>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D9FF2F] tabular-nums">
            {String(progress).padStart(2, '0')}%
          </span>
        </div>

        {/* Center Figma Bounding-Box Frame + Portfolio Wordmark + Handwritten Lime Signature */}
        <div className="relative z-10 h-[calc(100%-130px)] flex items-center justify-center px-5">
          <div className="relative px-7 sm:px-14 py-9 sm:py-12 border border-dashed border-white/20 bg-black/15 backdrop-blur-[2px]">
            {/* 8 Crisp White Figma Bounding-Box Handles */}
            <span className="absolute -top-1 -left-1 w-2 h-2 bg-white" />
            <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-white" />
            <span className="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 bg-white" />
            <span className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 bg-white" />
            <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-white" />
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white" />
            <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-white" />

            {/* Eyebrow role locking into place in Beat 2 */}
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={phase !== 'writing' ? { opacity: 1, y: 0 } : { opacity: 0.25, y: 6 }}
              transition={{ duration: 0.45 }}
              className="font-sans text-[11px] sm:text-xs font-medium tracking-wide text-white/80 mb-1"
            >
              CS Student <span className="text-[#D9FF2F]">&amp;</span> Full-Stack / AI Developer
            </motion.p>

            {/* Giant silver-white "Portfolio" with custom glowing N emblem inside the "o" */}
            <div className="relative flex items-center justify-center">
              <motion.h2
                initial={{ filter: 'blur(12px)', opacity: 0.28, scale: 0.98 }}
                animate={
                  phase !== 'writing'
                    ? { filter: 'blur(0px)', opacity: 1, scale: 1 }
                    : { filter: 'blur(9px)', opacity: 0.35, scale: 0.98 }
                }
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-extrabold text-[clamp(3.3rem,10vw,7.4rem)] leading-[0.9] tracking-[-0.045em] bg-gradient-to-b from-white via-[#E6E8E2] to-[#989C94] bg-clip-text text-transparent flex items-center"
              >
                <span>Portf</span>
                <span className="relative inline-flex items-center justify-center mx-[0.02em] w-[0.78em] h-[0.78em] rounded-full border-[0.11em] border-[#D9FF2F] bg-gradient-to-br from-[#0B3B2B] via-[#131812] to-black shadow-[0_0_28px_rgba(217,255,47,0.45)]">
                  <span className="font-display font-extrabold text-[0.48em] text-[#D9FF2F] leading-none">
                    N
                  </span>
                </span>
                <span>lio</span>
              </motion.h2>

              {/* Handwritten electric neon-lime cursive signature sweeping across! */}
              <motion.div
                initial={{ clipPath: 'inset(0% 100% 0% 0%)', opacity: 0.95 }}
                animate={{
                  clipPath: 'inset(0% 0% 0% 0%)',
                  x: phase !== 'writing' ? '14%' : '0%',
                  y: phase !== 'writing' ? '56%' : '4%',
                  scale: phase !== 'writing' ? 0.68 : 1,
                }}
                transition={{
                  clipPath: { duration: 1.0, ease: [0.4, 0, 0.2, 1] },
                  x: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                  y: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                  scale: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                }}
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <span
                  className="font-script font-bold text-[clamp(2.9rem,8.4vw,6.2rem)] leading-none text-[#D9FF2F] whitespace-nowrap -rotate-[5deg] px-2"
                  style={{
                    textShadow:
                      '0 0 22px rgba(217,255,47,0.65), 0 0 44px rgba(217,255,47,0.28)',
                  }}
                >
                  Neeraj Yadav
                </span>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom hairline progress bar & status */}
        <div className="relative z-10 px-6 sm:px-10 pb-6 flex items-center justify-between gap-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
            VIT Bhopal · India
          </span>

          <div className="w-40 sm:w-56 h-[2.5px] bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#D9FF2F] shadow-[0_0_16px_rgba(217,255,47,0.9)] rounded-full transition-[width] duration-75 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>

          <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
            Web · AI/ML · Fintech
          </span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
