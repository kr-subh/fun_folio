import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Code2, ShieldAlert } from 'lucide-react';
import { POSE_ANTICIPATION_CARD, TRI_CORE_MODULES, type SkillModule } from '../data/profile';
import { AvengerWatermark, type AvengerCharacter } from './AvengerWatermark';
import { GlitchHeader } from './HudPrimitives';

const SKILL_CHARACTER_MAP: Record<SkillModule['id'], AvengerCharacter> = {
  fullstack: 'ironman',
  ai: 'strange',
  security: 'widow',
};

const ICON_MAP: Record<SkillModule['id'], React.ReactNode> = {
  fullstack: <Code2 className="h-7 w-7 text-[#00F0FF]" />,
  ai: <BrainCircuit className="h-7 w-7 text-[#FACC15]" />,
  security: <ShieldAlert className="h-7 w-7 text-[#DC2626]" />,
};

const ACCENT_STYLES: Record<
  SkillModule['accent'],
  { glow: string; bar: string; badge: string }
> = {
  cyan: {
    glow: 'hover:shadow-[0_18px_50px_rgba(0,240,255,0.22)]',
    bar: 'bg-[#00F0FF]',
    badge: 'text-[#00F0FF] bg-[#00F0FF]/12',
  },
  gold: {
    glow: 'hover:shadow-[0_18px_50px_rgba(250,204,21,0.24)]',
    bar: 'bg-[#FACC15]',
    badge: 'text-[#FACC15] bg-[#FACC15]/14',
  },
  crimson: {
    glow: 'hover:shadow-[0_18px_50px_rgba(220,38,38,0.28)]',
    bar: 'bg-[#DC2626]',
    badge: 'text-[#FCA5A5] bg-[#DC2626]/20',
  },
};

export const SkillCards: React.FC = () => {
  const [focusedId, setFocusedId] = useState<string | null>(null);

  return (
    <section id="modules" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <GlitchHeader
          eyebrow="TACTICAL LOADOUT // TRI-CORE"
          title="Specialized Modules"
          accent="cyan"
        />

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3" style={{ perspective: 1100 }}>
          {TRI_CORE_MODULES.map((mod, idx) => {
            const style = ACCENT_STYLES[mod.accent];
            const isDimmed = focusedId !== null && focusedId !== mod.id;
            const isFocused = focusedId === mod.id;

            return (
              <motion.article
                key={mod.id}
                custom={idx}
                variants={POSE_ANTICIPATION_CARD}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                onHoverStart={() => setFocusedId(mod.id)}
                onHoverEnd={() => setFocusedId(null)}
                animate={
                  isFocused
                    ? {
                        opacity: 1,
                        rotateX: 4,
                        scale: [1, 0.96, 1.05, 1.03],
                        y: [0, 5, -12, -8],
                        transition: {
                          duration: 0.44,
                          times: [0, 0.22, 0.68, 1],
                          ease: [0.22, 1, 0.36, 1],
                        },
                      }
                    : {
                        opacity: isDimmed ? 0.35 : 1,
                        rotateX: 0,
                        scale: isDimmed ? 0.96 : 1,
                        filter: isDimmed ? 'blur(1.5px)' : 'blur(0px)',
                        y: 0,
                        transition: { type: 'spring', stiffness: 260, damping: 22 },
                      }
                }
                className={`card-3d-surface group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 backdrop-blur-md transition-shadow duration-300 ${
                  isFocused ? 'z-20' : 'z-10'
                } ${style.glow}`}
              >
                <AvengerWatermark character={SKILL_CHARACTER_MAP[mod.id] ?? 'ironman'} />
                {isFocused && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-4 -z-10 rounded-xl bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.18),transparent_70%)] blur-xl"
                  />
                )}
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-[#050507]">
                      {ICON_MAP[mod.id]}
                    </div>
                    <span
                      className={`rounded-sm px-2.5 py-1 font-mono text-[10px] tracking-widest uppercase ${style.badge}`}
                    >
                      {mod.code}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold tracking-wide text-[#FACC15] uppercase">
                    {mod.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#00F0FF]/80">{mod.subtitle}</p>

                  <p className="mt-4 text-base leading-relaxed text-[#F4F4F5]/85">
                    {mod.description}
                  </p>

                  <ul className="mt-5 space-y-2 pt-4">
                    {mod.specs.map((spec) => (
                      <li
                        key={spec}
                        className="flex items-center gap-2 font-mono text-xs text-[#FEF08A]/85"
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${style.bar}`} />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Telemetry Readiness Meter */}
                <div className="mt-6 pt-4">
                  <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] tracking-wider uppercase">
                    <span className="text-[#FACC15]/70">Sync Efficiency</span>
                    <span className="text-[#00F0FF]">{mod.telemetry}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${mod.telemetry}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: 0.2 + idx * 0.1 }}
                      className={`h-full ${style.bar}`}
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
