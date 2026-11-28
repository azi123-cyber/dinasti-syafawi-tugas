import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  gold: boolean;
}

export function PersianStarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let width = 0;
    let height = 0;
    let pointerX = 0.5;
    let pointerY = 0.5;
    let particles: Particle[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(Math.floor(rect.width), 320);
      height = Math.max(Math.floor(rect.height), 320);
      canvas.width = width;
      canvas.height = height;

      const count = Math.min(44, Math.max(20, Math.floor(width / 34)));
      particles = Array.from({ length: count }, (_, idx) => ({
        x: ((idx * 137.5) % 100) * 0.01 * width,
        y: ((idx * 73.1) % 100) * 0.01 * height,
        vx: (((idx % 7) - 3) * 0.05) || 0.04,
        vy: -0.05 - (idx % 5) * 0.025,
        radius: idx % 4 === 0 ? 2 : 1.2,
        alpha: 0.25 + (idx % 6) * 0.08,
        gold: idx % 3 === 0,
      }));
    };

    const drawGirihStar = (
      cx: number,
      cy: number,
      outerRadius: number,
      rotation: number,
      strokeStyle: string
    ) => {
      const points = 12;
      const innerRadius = outerRadius * 0.54;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rotation);
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = 1;

      ctx.beginPath();
      for (let i = 0; i <= points * 2; i++) {
        const angle = (i * Math.PI) / points;
        const r = i % 2 === 0 ? outerRadius : innerRadius;
        const x = Math.cos(angle) * r;
        const y = Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, outerRadius * 1.14, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    };

    const renderFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      const offsetX = (pointerX - 0.5) * 24;
      const offsetY = (pointerY - 0.5) * 18;
      const t = prefersReducedMotion ? 0 : time * 0.00009;

      drawGirihStar(
        width * 0.76 + offsetX * 0.45,
        height * 0.48 + offsetY * 0.35,
        Math.min(width, height) * 0.36,
        t,
        'rgba(212, 168, 83, 0.11)'
      );
      drawGirihStar(
        width * 0.76 + offsetX * 0.3,
        height * 0.48 + offsetY * 0.22,
        Math.min(width, height) * 0.22,
        -t * 1.4,
        'rgba(56, 189, 248, 0.09)'
      );

      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -12) p.y = height + 12;
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.gold
          ? `rgba(212, 168, 83, ${p.alpha})`
          : `rgba(148, 197, 255, ${p.alpha * 0.85})`;
        ctx.fill();
      }
    };

    const handlePointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        pointerX = (e.clientX - rect.left) / rect.width;
        pointerY = (e.clientY - rect.top) / rect.height;
      }
    };

    let isVisible = true;
    let lastFrameTime = 0;

    const loop = (time: number) => {
      if (!isVisible) return;
      if (time - lastFrameTime >= 33) {
        lastFrameTime = time;
        renderFrame(time);
      }
      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(loop);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible && !prefersReducedMotion) {
          window.cancelAnimationFrame(animationId);
          animationId = window.requestAnimationFrame(loop);
        } else {
          window.cancelAnimationFrame(animationId);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    resize();
    renderFrame(0);
    if (!prefersReducedMotion) {
      animationId = window.requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handlePointerMove, { passive: true });

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handlePointerMove);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Volumetric Persian Lapis & Gold Atmospheric Light Pools (Zero-cost CSS gradients) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_58%_58%_at_74%_42%,rgba(30,64,175,0.28)_0%,rgba(15,118,110,0.09)_48%,transparent_76%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_48%_48%_at_22%_72%,rgba(212,168,83,0.12)_0%,transparent_72%)]" />
      <canvas
        ref={canvasRef}
        data-testid="hero-ambient-canvas"
        className="absolute inset-0 h-full w-full"
      />
    </div>
  );
}
