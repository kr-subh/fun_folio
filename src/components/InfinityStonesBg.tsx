import React, { useRef } from 'react';
import { motion } from 'framer-motion';

interface InfinityStone {
  id: string;
  name: string;
  core: string;
  glow: string;
  initialPos: { top: string; left: string };
  driftX: number[];
  driftY: number[];
  duration: number;
  size: number;
}

const INFINITY_STONES: InfinityStone[] = [
  {
    id: 'space',
    name: 'Space Stone',
    core: '#60A5FA',
    glow: 'rgba(59, 130, 246, 0.55)',
    initialPos: { top: '14%', left: '8%' },
    driftX: [0, 24, -14, 0],
    driftY: [0, -20, 16, 0],
    duration: 15,
    size: 30,
  },
  {
    id: 'mind',
    name: 'Mind Stone',
    core: '#FEF08A',
    glow: 'rgba(250, 204, 21, 0.55)',
    initialPos: { top: '22%', left: '86%' },
    driftX: [0, -24, 16, 0],
    driftY: [0, 20, -18, 0],
    duration: 17,
    size: 28,
  },
  {
    id: 'reality',
    name: 'Reality Stone',
    core: '#F87171',
    glow: 'rgba(239, 68, 68, 0.6)',
    initialPos: { top: '48%', left: '6%' },
    driftX: [0, 20, -18, 0],
    driftY: [0, 24, -14, 0],
    duration: 16,
    size: 32,
  },
  {
    id: 'power',
    name: 'Power Stone',
    core: '#C084FC',
    glow: 'rgba(168, 85, 247, 0.55)',
    initialPos: { top: '60%', left: '88%' },
    driftX: [0, -26, 14, 0],
    driftY: [0, -22, 16, 0],
    duration: 19,
    size: 29,
  },
  {
    id: 'time',
    name: 'Time Stone',
    core: '#34D399',
    glow: 'rgba(16, 185, 129, 0.72)',
    initialPos: { top: '76%', left: '18%' },
    driftX: [0, 18, -14, 0],
    driftY: [0, -16, 12, 0],
    duration: 18,
    size: 30,
  },
  {
    id: 'soul',
    name: 'Soul Stone',
    core: '#FB923C',
    glow: 'rgba(249, 115, 22, 0.55)',
    initialPos: { top: '76%', left: '76%' },
    driftX: [0, -20, 20, 0],
    driftY: [0, 18, -22, 0],
    duration: 20,
    size: 28,
  },
];

const MULTIVERSE_BRANCHES = [
  // Main Sacred Timeline & branching multiverse strands radiating from center (180, 180)
  { d: 'M180 180 C 235 168, 275 115, 345 72', color: '#34D399', delay: 0 },
  { d: 'M180 180 C 245 190, 290 225, 350 265', color: '#10B981', delay: 0.3 },
  { d: 'M180 180 C 125 162, 85 110, 20 68', color: '#6EE7B7', delay: 0.5 },
  { d: 'M180 180 C 122 200, 78 242, 18 292', color: '#34D399', delay: 0.7 },
  { d: 'M180 180 C 195 115, 220 60, 245 12', color: '#A7F3D0', delay: 0.2 },
  { d: 'M180 180 C 165 245, 138 300, 110 348', color: '#10B981', delay: 0.6 },
  // Secondary Nexus Splits
  { d: 'M255 142 C 295 135, 325 148, 355 140', color: '#FACC15', delay: 0.9 },
  { d: 'M112 136 C 72 132, 42 150, 10 146', color: '#FACC15', delay: 1.1 },
  { d: 'M252 205 C 292 208, 322 195, 352 205', color: '#6EE7B7', delay: 1.3 },
];

/**
 * Branching Multiverse Timelines radiating dynamically from the Time Stone.
 */
const MultiverseTimelines: React.FC = () => (
  <svg
    width="360"
    height="360"
    viewBox="0 0 360 360"
    aria-hidden="true"
    className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 overflow-visible"
  >
    {/* Dr. Strange / Agamotto Time Ring */}
    <motion.circle
      cx="180"
      cy="180"
      r="42"
      fill="none"
      stroke="#34D399"
      strokeWidth="1.2"
      strokeDasharray="6 6"
      strokeOpacity="0.65"
      animate={{ rotate: 360 }}
      transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
      style={{ transformOrigin: '180px 180px' }}
    />

    {/* Branching Multiverse Timeline Strands */}
    {MULTIVERSE_BRANCHES.map((branch, idx) => (
      <motion.path
        key={idx}
        d={branch.d}
        fill="none"
        stroke={branch.color}
        strokeWidth={idx >= 6 ? '1.2' : '1.8'}
        strokeLinecap="round"
        strokeOpacity="0.72"
        strokeDasharray="10 8"
        initial={{ pathLength: 0.2, strokeDashoffset: 0 }}
        animate={{
          pathLength: [0.35, 1, 0.35],
          strokeDashoffset: [0, -64],
          opacity: [0.4, 0.9, 0.4],
        }}
        transition={{
          duration: 4.5 + idx * 0.35,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: branch.delay,
        }}
      />
    ))}
  </svg>
);

/**
 * Six draggable Infinity Stones flowing through the Z-black void,
 * with branching Multiverse Timelines radiating from the Time Stone.
 */
export const InfinityStonesBg: React.FC = () => {
  const boundsRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={boundsRef}
      className="pointer-events-none fixed inset-0 z-15 overflow-hidden"
    >
      {INFINITY_STONES.map((stone, idx) => (
        <motion.div
          key={stone.id}
          drag
          dragConstraints={boundsRef}
          dragElastic={0.08}
          dragMomentum={false}
          whileHover={{ scale: 1.25 }}
          whileDrag={{ scale: 1.38, zIndex: 40 }}
          style={{ top: stone.initialPos.top, left: stone.initialPos.left }}
          animate={{
            x: stone.driftX,
            y: stone.driftY,
            rotate: [0, 10, -8, 0],
          }}
          transition={{
            duration: stone.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: idx * 0.35,
          }}
          className="group pointer-events-auto absolute flex h-14 w-14 cursor-grab items-center justify-center active:cursor-grabbing"
          title={`Drag ${stone.name}`}
        >
          {/* Multiverse Timelines radiating from the Time Stone */}
          {stone.id === 'time' && <MultiverseTimelines />}

          {/* Ambient Cosmic Aura */}
          <div
            style={{
              width: stone.size * 3.4,
              height: stone.size * 3.4,
              background: `radial-gradient(circle, ${stone.glow} 0%, transparent 70%)`,
            }}
            className="pointer-events-none absolute rounded-full blur-xl opacity-80"
          />

          {/* Faceted Crystal Infinity Stone */}
          <svg
            width={stone.size}
            height={stone.size * 1.25}
            viewBox="0 0 32 40"
            className="relative drop-shadow-[0_0_14px_rgba(255,255,255,0.5)]"
          >
            <polygon
              points="16,2 29,13 24,35 8,35 3,13"
              fill={stone.core}
              fillOpacity="0.9"
            />
            <polygon
              points="16,2 29,13 16,20 3,13"
              fill="#FFFFFF"
              fillOpacity="0.34"
            />
            <polygon
              points="16,20 24,35 8,35"
              fill="#000000"
              fillOpacity="0.2"
            />
          </svg>

          {/* Subtle Hover Label */}
          <span className="pointer-events-none absolute -bottom-5 whitespace-nowrap rounded bg-black/80 px-2 py-0.5 font-mono text-[9px] tracking-widest text-white/80 uppercase opacity-0 transition-opacity group-hover:opacity-100">
            {stone.name}
          </span>
        </motion.div>
      ))}
    </div>
  );
};
