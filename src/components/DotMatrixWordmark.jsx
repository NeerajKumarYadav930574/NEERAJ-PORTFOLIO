import React, { useEffect, useRef } from 'react';

export function DotMatrixWordmark({ text = 'neeraj' }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    let animId = 0;
    let dots = [];
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;

    function buildDots() {
      const rect = container.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect.width));
      height = Math.max(210, Math.floor(width * 0.31));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      // Rasterize giant bold wordmark on offscreen canvas
      const off = document.createElement('canvas');
      off.width = width;
      off.height = height;
      const octx = off.getContext('2d');
      octx.clearRect(0, 0, width, height);

      // Fit text across ~92% width cleanly with vertical room for descenders (e.g. 'j')
      let fontSize = Math.floor(width * 0.29);
      octx.font = `700 ${fontSize}px "Inter Tight", "DM Sans", sans-serif`;
      const measured = octx.measureText(text).width;
      if (measured > width * 0.92) {
        fontSize = Math.floor(fontSize * ((width * 0.92) / measured));
      }

      octx.font = `700 ${fontSize}px "Inter Tight", "DM Sans", sans-serif`;
      octx.fillStyle = '#FFFFFF';
      octx.textAlign = 'center';
      octx.textBaseline = 'alphabetic';
      const m = octx.measureText(text);
      const textH = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
      const baselineY = (height - textH) / 2 + m.actualBoundingBoxAscent;
      octx.fillText(text, width / 2, baselineY);

      const img = octx.getImageData(0, 0, width, height).data;
      const gap = width < 640 ? 6 : width < 1024 ? 8 : 9;
      const dotSize = gap * 0.56;
      const newDots = [];

      for (let y = 0; y < height; y += gap) {
        for (let x = 0; x < width; x += gap) {
          const idx = (y * width + x) * 4 + 3;
          if (img[idx] > 110) {
            newDots.push({
              ox: x,
              oy: y,
              x,
              y,
              vx: 0,
              vy: 0,
              size: dotSize,
              glow: 0,
            });
          }
        }
      }
      dots = newDots;
    }

    function render() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const px = pointerRef.current.x;
      const py = pointerRef.current.y;
      const isActive = pointerRef.current.active;
      const radius = Math.max(115, width * 0.12);

      // Subtle emerald-lime ambient glow halo directly under pointer
      if (isActive) {
        const grad = ctx.createRadialGradient(px, py, 8, px, py, radius * 1.15);
        grad.addColorStop(0, 'rgba(217, 255, 47, 0.20)');
        grad.addColorStop(0.45, 'rgba(20, 145, 76, 0.16)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const dx = d.ox - px;
        const dy = d.oy - py;
        const dist = Math.hypot(dx, dy);

        let targetX = d.ox;
        let targetY = d.oy;
        let targetGlow = 0;

        if (isActive && dist < radius) {
          const force = (1 - dist / radius);
          const angle = Math.atan2(dy, dx);
          // Smooth wave ripple push + slight swirl mirroring reference c_24.jpg
          const push = force * force * 34;
          targetX = d.ox + Math.cos(angle + force * 0.45) * push;
          targetY = d.oy + Math.sin(angle + force * 0.45) * push;
          targetGlow = force;
        }

        // Spring physics
        d.vx = (d.vx + (targetX - d.x) * 0.14) * 0.72;
        d.vy = (d.vy + (targetY - d.y) * 0.14) * 0.72;
        d.x += d.vx;
        d.y += d.vy;
        d.glow += (targetGlow - d.glow) * 0.16;

        if (d.glow > 0.04) {
          const g = d.glow;
          const r = Math.round(235 - g * 68);
          const gr = Math.round(235 + g * 20);
          const b = Math.round(230 - g * 185);
          ctx.fillStyle = `rgb(${r}, ${gr}, ${b})`;
        } else {
          ctx.fillStyle = 'rgba(232, 234, 228, 0.90)';
        }

        const sz = d.size * (1 + d.glow * 0.18);
        ctx.fillRect(d.x - sz / 2, d.y - sz / 2, sz, sz);
      }

      animId = requestAnimationFrame(render);
    }

    buildDots();
    render();

    let roFrame = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(roFrame);
      roFrame = requestAnimationFrame(() => buildDots());
    });
    ro.observe(container);

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current.x = e.clientX - rect.left;
      pointerRef.current.y = e.clientY - rect.top;
      pointerRef.current.active = true;
    };
    const onLeave = () => {
      pointerRef.current.active = false;
    };

    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(animId);
      cancelAnimationFrame(roFrame);
      ro.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, [text]);

  return (
    <div ref={containerRef} className="w-full select-none cursor-crosshair pt-4 pb-1">
      <canvas ref={canvasRef} className="block w-full" aria-label={text} />
    </div>
  );
}
