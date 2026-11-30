import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Shield } from 'lucide-react';
import { DEVELOPER_PROFILE, POSE_TO_POSE_HOVER } from '../data/profile';
import { AvengerWatermark } from './AvengerWatermark';

export const CreedSection: React.FC = () => {
  return (
    <section id="creed" className="relative py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 34, scale: 0.93 }}
          whileInView={{
            opacity: [0, 0.75, 1, 1],
            y: [34, 42, -6, 0],
            scale: [0.93, 0.89, 1.02, 1],
          }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, times: [0, 0.22, 0.72, 1], ease: [0.22, 1, 0.36, 1] }}
          whileHover={POSE_TO_POSE_HOVER}
          className="card-3d-surface group relative overflow-hidden rounded-2xl p-8 backdrop-blur-md sm:p-12 md:p-16"
        >
          <AvengerWatermark character="cap" />
          {/* Subtle Animated Scanline Sweep */}
          <div className="scanline-overlay pointer-events-none absolute inset-0" />
          <div className="scan-sweep-line pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[#EF4444]/14 to-transparent" />

          {/* Classified Authorization Header (Borderless) */}
          <div className="relative z-10 mb-8 flex flex-wrap items-center justify-between gap-4 pb-4">
            <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.22em] text-[#FACC15] uppercase">
              <Lock className="h-4 w-4 text-[#DC2626]" />
              <span>STARK INDUSTRIES // ENCRYPTED MANIFESTO</span>
            </div>
            <div className="flex items-center gap-2 rounded-sm bg-[#00F0FF]/12 px-3 py-1 font-mono text-[11px] tracking-widest text-[#00F0FF]">
              <Shield className="h-3.5 w-3.5 text-[#FACC15]" />
              <span>AUTH-LEVEL: OMEGA</span>
            </div>
          </div>

          {/* Signature Quote in Cursive Gold-Red */}
          <blockquote className="relative z-10 text-center">
            <p className="font-cursive text-3xl leading-relaxed tracking-wide text-[#FEF08A] text-glow-red sm:text-4xl md:text-5xl">
              <span className="text-[#DC2626]">&ldquo;</span>
              {DEVELOPER_PROFILE.creed}
              <span className="text-[#DC2626]">&rdquo;</span>
            </p>
          </blockquote>

          {/* Footer Signature */}
          <div className="relative z-10 mt-8 flex items-center justify-center font-display text-xs tracking-[0.25em] text-[#FACC15]/85 uppercase">
            <span>{DEVELOPER_PROFILE.name} // CODE OF HONOR</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
