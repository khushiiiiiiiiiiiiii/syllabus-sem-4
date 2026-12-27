import { useEffect, useRef } from 'react';

interface VoidCanvasProps {
  className?: string;
}

export function VoidCanvas({ className = '' }: VoidCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationId = 0;
    let width = 0;
    let height = 0;

    const particles = Array.from({ length: 58 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.7 + Math.random() * 1.9,
      vx: (Math.random() - 0.5) * 0.00018,
      vy: -0.00008 - Math.random() * 0.00022,
      alpha: 0.16 + Math.random() * 0.52,
      hue: Math.random() > 0.35 ? '56, 189, 248' : '37, 99, 235',
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let tick = 0;

    const draw = () => {
      tick += 0.006;
      ctx.clearRect(0, 0, width, height);

      // Subtle atmospheric sapphire glow near upper right
      const grad = ctx.createRadialGradient(
        width * 0.72,
        height * 0.34,
        10,
        width * 0.72,
        height * 0.34,
        Math.max(width, height) * 0.55
      );
      grad.addColorStop(0, 'rgba(37, 99, 235, 0.14)');
      grad.addColorStop(0.5, 'rgba(14, 25, 48, 0.06)');
      grad.addColorStop(1, 'rgba(3, 5, 10, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Delicate drifting cosmic rings echoing spatial convergence
      ctx.save();
      ctx.translate(width * 0.74, height * 0.42);
      for (let i = 0; i < 3; i++) {
        const radius = Math.min(width, height) * (0.22 + i * 0.13);
        ctx.beginPath();
        ctx.strokeStyle = `rgba(56, 189, 248, ${0.055 - i * 0.012})`;
        ctx.lineWidth = 1;
        ctx.ellipse(
          0,
          0,
          radius,
          radius * 0.86,
          tick * (i % 2 === 0 ? 0.3 : -0.2) + i * 0.7,
          0,
          Math.PI * 2
        );
        ctx.stroke();
      }
      ctx.restore();

      // Floating dark-blue dust motes
      for (const p of particles) {
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -0.02) {
            p.y = 1.02;
            p.x = Math.random();
          }
          if (p.x < -0.02) p.x = 1.02;
          if (p.x > 1.02) p.x = -0.02;
        }

        const px = p.x * width;
        const py = p.y * height;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
        ctx.fill();
      }

      if (!prefersReduced) {
        animationId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
