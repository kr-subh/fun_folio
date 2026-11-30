import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShieldCheck } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Protocol', href: '#protocol' },
  { label: 'Modules', href: '#modules' },
  { label: 'Vault', href: '#vault' },
  { label: 'Creed', href: '#creed' },
  { label: 'Transmit', href: '#contact' },
];

interface NavbarProps {
  onReplaySuitUp?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onReplaySuitUp }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 bg-[#050507]/80 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Avengers Stylized "A" Monogram Logo */}
        <a href="#protocol" className="group flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#1F0B0E] shadow-[0_0_18px_rgba(250,204,21,0.3)] transition-all group-hover:scale-105 group-hover:shadow-[0_0_26px_rgba(250,204,21,0.65)]">
            <svg
              viewBox="0 0 64 64"
              className="h-6 w-6 text-[#FACC15] transition-transform duration-300 group-hover:scale-110"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="32" cy="32" r="26" stroke="currentColor" strokeWidth="2.5" strokeOpacity="0.45" />
              <path
                d="M34 10L16 50H23.5L27.8 39.5H39.5L36 47H43.5L48 54L34 10ZM30.2 33.5L34.2 23.2L37.5 33.5H30.2Z"
                fill="currentColor"
              />
              <path d="M22 36L46 31" stroke="#DC2626" strokeWidth="2.8" strokeLinecap="round" />
            </svg>
          </div>
          <div className="hidden sm:block">
            <div className="font-display text-sm font-bold tracking-[0.2em] text-[#FACC15]">
              STARK<span className="text-[#DC2626]">.MARK-85</span>
            </div>
            <div className="font-mono text-[10px] tracking-widest text-[#00F0FF]/75">
              S.H.I.E.L.D // CLEARANCE-09
            </div>
          </div>
        </a>

        {/* Status Badge (Click to replay Infinity Snap) */}
        <button
          type="button"
          onClick={onReplaySuitUp}
          title="Replay Infinity Gauntlet Snap Sequence"
          className="hidden items-center gap-2 rounded-full bg-[#1F0B0E]/90 px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-[#FACC15] shadow-[0_0_20px_rgba(250,204,21,0.16)] transition-colors hover:bg-[#DC2626]/25 hover:text-white lg:flex cursor-pointer"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00F0FF] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00F0FF]" />
          </span>
          <ShieldCheck className="h-3.5 w-3.5 text-[#FACC15]" />
          <span>STATUS: ONLINE // REPLAY SNAP</span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <motion.a
              key={item.href}
              href={item.href}
              whileHover={{
                y: [0, 3, -5, -2],
                scale: [1, 0.95, 1.07, 1.04],
                transition: { duration: 0.34, times: [0, 0.24, 0.7, 1], ease: [0.22, 1, 0.36, 1] },
              }}
              whileTap={{ scale: 0.94 }}
              className="rounded-sm px-3.5 py-2 font-hud text-sm font-semibold tracking-[0.16em] text-[#FACC15]/85 uppercase transition-colors hover:bg-[#DC2626]/20 hover:text-[#FEF08A]"
            >
              {item.label}
            </motion.a>
          ))}
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded bg-[#0C0C10] p-2 text-[#EF4444] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-[#050507]/95 md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              <div className="mb-2 flex items-center gap-2 font-mono text-[10px] tracking-wider text-[#F87171]">
                <span className="h-2 w-2 rounded-full bg-[#EF4444] animate-pulse" />
                STATUS: ONLINE // AVENGERS PROTOCOL ACTIVE
              </div>
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded px-3 py-2.5 font-hud text-sm font-semibold tracking-[0.18em] text-[#FCA5A5] uppercase hover:bg-[#0C0C10] hover:text-[#EF4444]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
