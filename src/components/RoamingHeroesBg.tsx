import React from 'react';
import { motion } from 'framer-motion';

/**
 * Clean, uncluttered Z-black background skirmishes positioned along outer margins
 * so foreground text, cards, and J.A.R.V.I.S. stay at 100% crisp intensity:
 * - Thor (Stormbreaker) vs. Hulk
 * - Shaktimaan vs. Krrish
 * - Spider-Man swinging overhead on webs
 */
export const RoamingHeroesBg: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-5 overflow-hidden"
    >
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <linearGradient id="ironCrimsonGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#EF4444" />
            <stop offset="50%" stopColor="#B91C1C" />
            <stop offset="100%" stopColor="#450A0A" />
          </linearGradient>
          <linearGradient id="ironGoldGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="50%" stopColor="#EAB308" />
            <stop offset="100%" stopColor="#854D0E" />
          </linearGradient>
          <linearGradient id="hulkGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22C55E" />
            <stop offset="60%" stopColor="#15803D" />
            <stop offset="100%" stopColor="#052E16" />
          </linearGradient>
          <linearGradient id="shaktimaanGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#DC2626" />
            <stop offset="55%" stopColor="#7F1D1D" />
            <stop offset="100%" stopColor="#450A0A" />
          </linearGradient>
          <linearGradient id="krrishCoatGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3F3F46" />
            <stop offset="50%" stopColor="#18181B" />
            <stop offset="100%" stopColor="#09090B" />
          </linearGradient>
        </defs>
      </svg>

      {/* 1. SHAKTIMAAN vs. KRRISH — High Upper-Right Margin */}
      <motion.div
        animate={{ x: ['66vw', '71vw', '66vw'], y: ['10vh', '14vh', '10vh'] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-0 left-0 flex items-center gap-6 opacity-35"
      >
        <motion.div
          animate={{ rotate: [0, 8, -8, 0], y: [0, -6, 0] }}
          transition={{ duration: 3.4, repeat: Infinity }}
          className="relative flex items-center justify-center"
        >
          <motion.div
            animate={{ rotate: 360, scale: [0.92, 1.12, 0.92] }}
            transition={{
              rotate: { duration: 4, repeat: Infinity, ease: 'linear' },
              scale: { duration: 2, repeat: Infinity },
            }}
            className="absolute h-16 w-16 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.45)_0%,rgba(239,68,68,0.22)_50%,transparent_75%)] blur-[2px]"
          />
          <svg width="68" height="76" viewBox="0 0 80 90" className="relative">
            <path d="M28 84 L32 34 L48 34 L52 84 Z" fill="url(#shaktimaanGrad)" />
            <rect x="31" y="54" width="18" height="4" fill="url(#ironGoldGrad)" />
            <circle cx="40" cy="22" r="8" fill="#FDE68A" />
            <path d="M32 20 Q40 12 48 20 Z" fill="#18181B" />
            <circle cx="40" cy="42" r="6.5" fill="url(#ironGoldGrad)" />
            <circle cx="40" cy="42" r="3" fill="#FFFFFF" />
            <line x1="48" y1="38" x2="72" y2="36" stroke="url(#shaktimaanGrad)" strokeWidth="5" strokeLinecap="round" />
            <circle cx="74" cy="36" r="4.5" fill="#FACC15" />
          </svg>
        </motion.div>

        <motion.div
          animate={{ scale: [0.6, 1.35, 0.6], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 0.9, repeat: Infinity }}
          className="h-6 w-6 rounded-full bg-[radial-gradient(circle,#FFFFFF_0%,#FACC15_45%,#38BDF8_75%,transparent_100%)]"
        />

        <motion.div
          animate={{ x: [0, -8, 0], y: [0, 6, 0] }}
          transition={{ duration: 3.4, repeat: Infinity }}
        >
          <svg width="74" height="78" viewBox="0 0 86 90">
            <path d="M44 32 Q72 28 82 62 Q60 66 42 56 Z" fill="url(#krrishCoatGrad)" />
            <path d="M30 84 L34 32 L50 32 L52 84 Z" fill="url(#krrishCoatGrad)" />
            <circle cx="40" cy="22" r="8" fill="#E2E8F0" />
            <rect x="33" y="19" width="12" height="4" rx="1.5" fill="#09090B" />
            <line x1="34" y1="38" x2="10" y2="36" stroke="#27272A" strokeWidth="5" strokeLinecap="round" />
            <circle cx="8" cy="36" r="4.5" fill="#38BDF8" />
          </svg>
        </motion.div>
      </motion.div>

      {/* 2. THOR (Stormbreaker) vs. HULK — Lower-Right / Outer Margin */}
      <motion.div
        animate={{ x: ['72vw', '66vw', '72vw'], y: ['76vh', '72vh', '76vh'] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-0 left-0 flex items-center gap-4 opacity-35"
      >
        <motion.svg
          width="96"
          height="70"
          viewBox="0 0 130 84"
          animate={{ x: [0, 10, 0], rotate: [-6, 4, -6] }}
          transition={{ duration: 2.8, repeat: Infinity }}
        >
          <path d="M52 38 Q86 24 122 36 Q94 52 54 50 Z" fill="url(#ironCrimsonGrad)" fillOpacity="0.9" />
          <path d="M36 34 L68 36 L66 50 L34 46 Z" fill="#1E293B" />
          <circle cx="32" cy="36" r="8" fill="#E2E8F0" />
          <line x1="38" y1="38" x2="18" y2="28" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
          <line x1="12" y1="42" x2="22" y2="12" stroke="#92400E" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M10 10 L28 6 L26 20 L14 18 Z" fill="#CBD5E1" />
          <polyline points="16,12 6,24 14,28 4,40" fill="none" stroke="#00F0FF" strokeWidth="2" />
        </motion.svg>

        <motion.svg
          width="90"
          height="82"
          viewBox="0 0 110 100"
          animate={{ x: [0, -10, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 2.8, repeat: Infinity }}
        >
          <path d="M20 74 L22 34 L40 16 L70 16 L88 34 L86 74 Z" fill="url(#hulkGrad)" />
          <path d="M28 68 L82 68 L78 90 L58 90 L55 78 L52 90 L32 90 Z" fill="#6B21A8" />
          <circle cx="55" cy="18" r="11" fill="url(#hulkGrad)" />
          <circle cx="14" cy="42" r="12" fill="#16A34A" />
          <circle cx="96" cy="42" r="12" fill="#16A34A" />
        </motion.svg>
      </motion.div>

      {/* 3. SPIDER-MAN — Swinging High Overhead on Webs */}
      <motion.div
        initial={{ x: '-12vw', y: '8vh' }}
        animate={{
          x: ['-12vw', '32vw', '75vw', '108vw', '52vw', '-12vw'],
          y: ['8vh', '16vh', '9vh', '18vh', '12vh', '8vh'],
          rotate: [-22, 16, -18, 20, -14, -22],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
        className="absolute top-0 left-0 opacity-40"
      >
        <svg
          width="104"
          height="128"
          viewBox="0 0 120 150"
          className="overflow-visible"
        >
          <line x1="64" y1="82" x2="96" y2="-90" stroke="#E2E8F0" strokeWidth="1.5" strokeOpacity="0.6" />
          <line
            x1="68"
            y1="86"
            x2="135"
            y2="46"
            stroke="#F8FAFC"
            strokeWidth="1.2"
            strokeDasharray="4 3"
            strokeOpacity="0.5"
          />
          <path
            d="M42 106 L24 122 L34 134"
            fill="none"
            stroke="#1D4ED8"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M48 108 L40 128 L52 132"
            fill="none"
            stroke="#DC2626"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <ellipse cx="52" cy="98" rx="12" ry="8" transform="rotate(-25 52 98)" fill="#DC2626" />
          <line x1="56" y1="92" x2="66" y2="82" stroke="#DC2626" strokeWidth="5" strokeLinecap="round" />
          <circle cx="64" cy="96" r="7.5" fill="#DC2626" />
          <polygon points="65,93 70,94 68,97" fill="#FFFFFF" />
        </svg>
      </motion.div>
    </div>
  );
};
