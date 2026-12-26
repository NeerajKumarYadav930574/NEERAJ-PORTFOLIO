import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/* Minimal matte-black loader with centered letter 'N' and circular iris opening reveal */
export function LoaderScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [opening, setOpening] = useState(false);
  const [done, setDone] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDone(true);
      onCompleteRef.current?.();
      return;
    }

    document.body.style.overflow = 'hidden';

    const start = performance.now();
    const duration = 950;
    let raf = 0;
    let t1 = 0;
    let t2 = 0;
    let cancelled = false;

    const tick = (now) => {
      if (cancelled) return;
      const elapsed = Math.max(0, now - start);
      const t = Math.min(1, Math.max(0, elapsed / duration));
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(eased);

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        t1 = window.setTimeout(() => {
          if (cancelled) return;
          setOpening(true);
          document.body.style.overflow = '';
          onCompleteRef.current?.();
          t2 = window.setTimeout(() => {
            if (cancelled) return;
            setDone(true);
          }, 860);
        }, 120);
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

  if (done) return null;

  const r = 46;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ * (1 - progress);

  return (
    <div
      className={`fixed inset-0 z-[100] ${opening ? 'pointer-events-none' : ''}`}
      aria-label="Loading portfolio"
    >
      {/* Expanding circular cutout opening outward from the center letter 'N' */}
      <svg
        className="w-full h-full block"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <mask id="iris-opening-mask">
            <rect width="100" height="100" fill="white" />
            <motion.circle
              cx="50"
              cy="50"
              initial={{ r: 0 }}
              animate={{ r: opening ? 105 : 0 }}
              transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
              fill="black"
            />
          </mask>
        </defs>
        <rect
          width="100"
          height="100"
          fill="#0B0D0A"
          mask="url(#iris-opening-mask)"
        />
      </svg>

      {/* Center crisp letter 'N' + thin circular lime ring */}
      <motion.div
        animate={opening ? { opacity: 0, scale: 1.25 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="relative w-28 h-28 flex items-center justify-center">
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 w-full h-full -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx="50"
              cy="50"
              r={r}
              fill="none"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="2.2"
            />
            <circle
              cx="50"
              cy="50"
              r={r}
              fill="none"
              stroke="#D9FF2F"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeDasharray={circ}
              strokeDashoffset={dashOffset}
            />
          </svg>

          <span className="font-display font-bold text-5xl tracking-[-0.04em] text-white select-none">
            N
          </span>
        </div>
      </motion.div>
    </div>
  );
}
