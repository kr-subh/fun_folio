import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface GlitchHeaderProps {
  eyebrow: string;
  title: string;
  accent?: 'cyan' | 'crimson' | 'gold';
}

export const GlitchHeader: React.FC<GlitchHeaderProps> = ({
  eyebrow,
  title,
  accent = 'cyan',
}) => {
  const accentText =
    accent === 'crimson'
      ? 'text-[#DC2626]'
      : accent === 'gold'
        ? 'text-[#FACC15]'
        : 'text-[#00F0FF]';

  const barBg =
    accent === 'crimson'
      ? 'bg-[#DC2626]'
      : accent === 'gold'
        ? 'bg-[#FACC15]'
        : 'bg-[#00F0FF]';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{
        opacity: [0, 0.65, 1, 1],
        y: [24, 30, -4, 0],
        scale: [0.96, 0.94, 1.02, 1],
      }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.65, times: [0, 0.22, 0.72, 1], ease: [0.22, 1, 0.36, 1] }}
      className="mb-12"
    >
      <div className="mb-2 flex items-center gap-3 font-mono text-xs tracking-[0.28em] uppercase">
        <span className={`inline-block h-2 w-2 rounded-full ${barBg} animate-pulse`} />
        <span className={accentText}>{eyebrow}</span>
      </div>
      <h2 className="glitch-hover font-display text-3xl font-bold tracking-wider text-[#FACC15] uppercase sm:text-4xl md:text-5xl">
        {title}
      </h2>
    </motion.div>
  );
};

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'cyan' | 'crimson' | 'ghost';
  className?: string;
  type?: 'button' | 'submit';
  target?: string;
  rel?: string;
}

/**
 * Borderless magnetic button with anticipation wind-up on hover/tap and spotlight glow.
 */
export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  href,
  onClick,
  variant = 'cyan',
  className = '',
  type = 'button',
  target,
  rel,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const styles =
    variant === 'crimson'
      ? 'bg-[#B91C1C] text-[#FEF08A] hover:bg-[#DC2626] hover:shadow-[0_0_30px_rgba(220,38,38,0.6)]'
      : variant === 'ghost'
        ? 'bg-[#1F0B0E] text-[#FACC15] hover:bg-[#FACC15]/20 hover:text-white hover:shadow-[0_0_24px_rgba(250,204,21,0.3)]'
        : 'bg-[#FACC15] text-[#000000] hover:bg-[#FEF08A] hover:shadow-[0_0_28px_rgba(250,204,21,0.55)]';

  const baseClasses = `group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-sm px-6 py-3 font-hud text-sm font-bold tracking-[0.18em] uppercase transition-colors duration-300 cursor-pointer ${styles} ${className}`;

  const inner = (
    <>
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      whileHover={{ scale: [1, 0.96, 1.04], transition: { duration: 0.3, times: [0, 0.3, 1] } }}
      whileTap={{ scale: 0.93 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, mass: 0.2 }}
      className="inline-block"
    >
      {href ? (
        <a href={href} target={target} rel={rel} className={baseClasses}>
          {inner}
        </a>
      ) : (
        <button type={type} onClick={onClick} className={baseClasses}>
          {inner}
        </button>
      )}
    </motion.div>
  );
};

/**
 * Interactive holographic particle field that reacts subtly to cursor movement.
 */
export const ParticleField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const mouse = { x: -1000, y: -1000 };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const count = Math.min(55, Math.floor(window.innerWidth / 28));
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.6,
      color: Math.random() > 0.55 ? '#FACC15' : Math.random() > 0.25 ? '#DC2626' : '#00F0FF',
    }));

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of particles) {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 140 && dist > 1) {
          p.x -= (dx / dist) * 0.65;
          p.y -= (dy / dist) * 0.65;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.45;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-70"
    />
  );
};
