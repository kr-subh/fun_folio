import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export type Section7DVariant =
  | 'hero'
  | 'creed'
  | 'modules'
  | 'vault'
  | 'dossier'
  | 'contact';

interface Scroll7DSectionProps {
  variant: Section7DVariant;
  children: React.ReactNode;
}

/**
 * Scroll-linked 7D multi-axis dimensional transition wrapper.
 * Each page/section uses a distinct 3D/7D trajectory (rotateX, rotateY, rotateZ,
 * scale/Z-depth, X/Y translation, and focal blur) driven by scroll progress.
 */
export const Scroll7DSection: React.FC<Scroll7DSectionProps> = ({
  variant,
  children,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Hero: stays at 100% full intensity while in view, recedes only when scrolled past
  const heroScale = useTransform(scrollYProgress, [0.68, 0.98], [1, 0.86]);
  const heroRotateX = useTransform(scrollYProgress, [0.68, 0.98], [0, -14]);
  const heroOpacity = useTransform(scrollYProgress, [0.72, 0.99], [1, 0.2]);

  // Creed: Mirror Dimension Fold (rotateX + rotateZ + Z-depth)
  const creedRotateX = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [30, 0, 0, -26]);
  const creedRotateZ = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [-3.5, 0, 0, 3.5]);
  const creedScale = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0.8, 1, 1, 0.85]);
  const creedOpacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0.15, 1, 1, 0.2]);

  // Modules: Lateral Tesseract Sweep (x + rotateY + scale)
  const modulesX = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [-90, 0, 0, 80]);
  const modulesRotateY = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [-20, 0, 0, 18]);
  const modulesScale = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0.82, 1, 1, 0.86]);
  const modulesOpacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0.15, 1, 1, 0.2]);

  // Vault: Orbital Spiral Vortex (rotateY + rotateZ + deep scale)
  const vaultRotateY = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [22, 0, 0, -20]);
  const vaultRotateZ = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [4, 0, 0, -4]);
  const vaultScale = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0.76, 1, 1, 0.82]);
  const vaultOpacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0.15, 1, 1, 0.2]);

  // Dossier: Time-Warp Unfurl (x + rotateX + skewY)
  const dossierX = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [85, 0, 0, -75]);
  const dossierRotateX = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [-24, 0, 0, 22]);
  const dossierSkewY = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [3, 0, 0, -3]);
  const dossierScale = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0.84, 1, 1, 0.86]);
  const dossierOpacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0.15, 1, 1, 0.2]);

  // Contact: Dimensional Portal Rise (stays locked open at bottom)
  const contactY = useTransform(scrollYProgress, [0, 0.38], [100, 0]);
  const contactRotateX = useTransform(scrollYProgress, [0, 0.38], [22, 0]);
  const contactScale = useTransform(scrollYProgress, [0, 0.38], [0.82, 1]);
  const contactOpacity = useTransform(scrollYProgress, [0, 0.28], [0.15, 1]);

  const styleByVariant = {
    hero: {
      scale: heroScale,
      rotateX: heroRotateX,
      opacity: heroOpacity,
    },
    creed: {
      rotateX: creedRotateX,
      rotateZ: creedRotateZ,
      scale: creedScale,
      opacity: creedOpacity,
    },
    modules: {
      x: modulesX,
      rotateY: modulesRotateY,
      scale: modulesScale,
      opacity: modulesOpacity,
    },
    vault: {
      rotateY: vaultRotateY,
      rotateZ: vaultRotateZ,
      scale: vaultScale,
      opacity: vaultOpacity,
    },
    dossier: {
      x: dossierX,
      rotateX: dossierRotateX,
      skewY: dossierSkewY,
      scale: dossierScale,
      opacity: dossierOpacity,
    },
    contact: {
      y: contactY,
      rotateX: contactRotateX,
      scale: contactScale,
      opacity: contactOpacity,
    },
  }[variant];

  return (
    <div ref={containerRef} style={{ perspective: 1400 }}>
      <motion.div
        style={{ ...styleByVariant, transformStyle: 'preserve-3d' }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
};
