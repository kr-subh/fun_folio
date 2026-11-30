import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Cpu, Activity } from 'lucide-react';
import { DEVELOPER_PROFILE, POSE_ANTICIPATION_CARD } from '../data/profile';
import { AvengerWatermark, type AvengerCharacter } from './AvengerWatermark';
import { GlitchHeader } from './HudPrimitives';

const MILESTONE_CHARACTERS: AvengerCharacter[] = ['cap', 'ironman', 'panther', 'thor'];

const MILESTONES = [
  {
    year: '2025',
    phase: 'PHASE 01 // INDUCTION',
    detail: 'Enrolled at Mirai School of Technology; foundational systems, algorithms & web core.',
    status: 'COMPLETED',
  },
  {
    year: '2026',
    phase: 'PHASE 02 // FULL-STACK & AI',
    detail: 'Specializing in React architectures, TypeScript microservices & agentic AI workflows.',
    status: 'ACTIVE',
  },
  {
    year: '2027 - 2028',
    phase: 'PHASE 03 // OFFENSIVE SECURITY',
    detail: 'Deep-dive penetration testing, zero-day vulnerability research & cloud hardening.',
    status: 'QUEUED',
  },
  {
    year: '2029',
    phase: 'PHASE 04 // GRADUATION PROTOCOL',
    detail: 'Class of 2029 deployment — full-spectrum engineer & security researcher.',
    status: 'TARGET',
  },
];

export const AcademicDossier: React.FC = () => {
  const { institution, graduationYear, degree } = DEVELOPER_PROFILE.education;
  const progressPercent = 34;
  const [focusedYear, setFocusedYear] = useState<string | null>(null);

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <GlitchHeader
          eyebrow="S.H.I.E.L.D. ACADEMY // TRAINING LOG"
          title="Academic Dossier"
          accent="gold"
        />

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{
            opacity: [0, 0.75, 1, 1],
            y: [30, 38, -5, 0],
            scale: [0.95, 0.92, 1.015, 1],
          }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, times: [0, 0.22, 0.72, 1], ease: [0.22, 1, 0.36, 1] }}
          className="card-3d-surface group relative overflow-hidden rounded-2xl p-6 backdrop-blur-md sm:p-10"
        >
          <AvengerWatermark character="strange" />
          {/* Top Institution Telemetry Header (Borderless) */}
          <div className="flex flex-col justify-between gap-6 pb-8 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-sm bg-[#DC2626]/20 text-[#FACC15]">
                <GraduationCap className="h-7 w-7" />
              </div>
              <div>
                <div className="font-mono text-xs tracking-[0.22em] text-[#00F0FF] uppercase">
                  INSTITUTION RECORD // VERIFIED
                </div>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#FACC15] uppercase sm:text-3xl">
                  {institution}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#F4F4F5]/75 sm:text-sm">
                  {degree} • Class of {graduationYear}
                </p>
              </div>
            </div>

            {/* Futuristic Progress Telemetry Meter (Borderless) */}
            <div className="w-full max-w-sm rounded-sm bg-[#050507]/90 p-4">
              <div className="mb-2 flex items-center justify-between font-mono text-xs">
                <span className="flex items-center gap-1.5 text-[#00F0FF]">
                  <Activity className="h-3.5 w-3.5" />
                  DEGREE TELEMETRY
                </span>
                <span className="font-bold text-[#FACC15]">{progressPercent}% // Y2026</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10 p-0.5">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${progressPercent}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1 }}
                  className="h-full rounded-full bg-gradient-to-r from-[#DC2626] via-[#FACC15] to-[#00F0FF]"
                />
              </div>
              <div className="mt-2 flex justify-between font-mono text-[10px] text-[#F4F4F5]/55">
                <span>2025 START</span>
                <span>2029 GRADUATION</span>
              </div>
            </div>
          </div>

          {/* Timeline Grid (Borderless + Staging the Focus + 3D Cards) */}
          <div
            className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
            style={{ perspective: 1000 }}
          >
            {MILESTONES.map((item, idx) => {
              const isFocused = focusedYear === item.year;
              const isDimmed = focusedYear !== null && focusedYear !== item.year;

              return (
              <motion.div
                key={item.year}
                custom={idx}
                variants={POSE_ANTICIPATION_CARD}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                onHoverStart={() => setFocusedYear(item.year)}
                onHoverEnd={() => setFocusedYear(null)}
                animate={
                  isFocused
                    ? {
                        opacity: 1,
                        filter: 'blur(0px)',
                        scale: [1, 0.96, 1.045, 1.025],
                        y: [0, 5, -10, -6],
                        transition: {
                          duration: 0.42,
                          times: [0, 0.22, 0.68, 1],
                          ease: [0.22, 1, 0.36, 1],
                        },
                      }
                    : {
                        opacity: isDimmed ? 0.35 : 1,
                        scale: isDimmed ? 0.96 : 1,
                        filter: isDimmed ? 'blur(1.5px)' : 'blur(0px)',
                        y: 0,
                        transition: { type: 'spring', stiffness: 250, damping: 22 },
                      }
                }
                className={`card-3d-surface group relative overflow-hidden rounded-xl p-5 transition-shadow ${
                  isFocused ? 'z-20' : 'z-10'
                }`}
              >
                <AvengerWatermark character={MILESTONE_CHARACTERS[idx % MILESTONE_CHARACTERS.length]} />
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-display text-lg font-bold text-[#FACC15]">{item.year}</span>
                  <span
                    className={`rounded-sm px-2 py-0.5 font-mono text-[10px] tracking-wider ${
                      item.status === 'ACTIVE'
                        ? 'bg-[#00F0FF]/20 text-[#00F0FF]'
                        : item.status === 'COMPLETED'
                          ? 'bg-[#FACC15]/20 text-[#FACC15]'
                          : 'bg-white/10 text-[#F4F4F5]/70'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <div className="mb-2 flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#FEF08A]">
                  <Cpu className="h-3.5 w-3.5 text-[#DC2626]" />
                  <span>{item.phase}</span>
                </div>
                <p className="text-sm leading-relaxed text-[#F4F4F5]/75">{item.detail}</p>
              </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
