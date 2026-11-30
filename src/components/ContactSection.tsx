import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Mail, Phone, Send, Radio } from 'lucide-react';
import { DEVELOPER_PROFILE, POSE_ANTICIPATION_CARD } from '../data/profile';
import { AvengerWatermark } from './AvengerWatermark';
import { GlitchHeader, MagneticButton } from './HudPrimitives';

const GitHubIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

const LinkedInIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.95v5.66H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [transmitted, setTransmitted] = useState(false);
  const [focusedPanel, setFocusedPanel] = useState<'info' | 'form' | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setTransmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <GlitchHeader
          eyebrow="ENCRYPTED COMMS // CHANNEL-07"
          title="Initiate Transmission"
          accent="cyan"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12" style={{ perspective: 1100 }}>
          {/* Direct Comms Dossier (Borderless + Staging) */}
          <motion.div
            custom={0}
            variants={POSE_ANTICIPATION_CARD}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            onHoverStart={() => setFocusedPanel('info')}
            onHoverEnd={() => setFocusedPanel(null)}
            animate={
              focusedPanel === 'info'
                ? {
                    opacity: 1,
                    filter: 'blur(0px)',
                    scale: [1, 0.97, 1.025, 1.015],
                    y: [0, 4, -8, -5],
                    transition: {
                      duration: 0.42,
                      times: [0, 0.22, 0.68, 1],
                      ease: [0.22, 1, 0.36, 1],
                    },
                  }
                : {
                    opacity: focusedPanel === 'form' ? 0.4 : 1,
                    scale: focusedPanel === 'form' ? 0.97 : 1,
                    filter: focusedPanel === 'form' ? 'blur(1.5px)' : 'blur(0px)',
                    y: 0,
                    transition: { type: 'spring', stiffness: 250, damping: 22 },
                  }
            }
            className={`card-3d-surface group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 backdrop-blur-md sm:p-8 lg:col-span-5 ${
              focusedPanel === 'info' ? 'z-20' : 'z-10'
            }`}
          >
            <AvengerWatermark character="widow" />
            <div>
              <div className="mb-4 flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#00F0FF] uppercase">
                <Radio className="h-4 w-4 animate-pulse text-[#DC2626]" />
                <span>DIRECT UPLINK COORDINATES</span>
              </div>
              <h3 className="font-cursive text-4xl font-normal text-[#FACC15]">
                {DEVELOPER_PROFILE.name}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[#F4F4F5]/75">
                Available for full-stack architecture, AI agent engineering, and security auditing
                collaborations.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href={`mailto:${DEVELOPER_PROFILE.contact.email}`}
                  className="group flex items-center gap-3.5 rounded-xl bg-[#050507]/85 p-3.5 transition-all hover:bg-[#DC2626]/15"
                >
                  <Mail className="h-5 w-5 text-[#FACC15]" />
                  <div>
                    <div className="font-mono text-[10px] tracking-widest text-[#00F0FF]/70 uppercase">
                      Encrypted Mail
                    </div>
                    <div className="font-mono text-xs text-white group-hover:text-[#FACC15] sm:text-sm">
                      {DEVELOPER_PROFILE.contact.email}
                    </div>
                  </div>
                </a>

                <a
                  href={`tel:${DEVELOPER_PROFILE.contact.phone.replace(/\s+/g, '')}`}
                  className="group flex items-center gap-3.5 rounded-xl bg-[#050507]/85 p-3.5 transition-all hover:bg-[#FACC15]/12"
                >
                  <Phone className="h-5 w-5 text-[#00F0FF]" />
                  <div>
                    <div className="font-mono text-[10px] tracking-widest text-[#00F0FF]/70 uppercase">
                      Voice Comms
                    </div>
                    <div className="font-mono text-xs text-white group-hover:text-[#00F0FF] sm:text-sm">
                      {DEVELOPER_PROFILE.contact.phone}
                    </div>
                  </div>
                </a>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 pt-6">
              <MagneticButton
                href={DEVELOPER_PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                variant="ghost"
                className="flex-1"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </MagneticButton>
              <MagneticButton
                href={DEVELOPER_PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                variant="cyan"
                className="flex-1"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </MagneticButton>
            </div>
          </motion.div>

          {/* Encrypted Contact Terminal Form (Borderless + Staging) */}
          <motion.div
            custom={1}
            variants={POSE_ANTICIPATION_CARD}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            onHoverStart={() => setFocusedPanel('form')}
            onHoverEnd={() => setFocusedPanel(null)}
            animate={
              focusedPanel === 'form'
                ? {
                    opacity: 1,
                    filter: 'blur(0px)',
                    scale: [1, 0.97, 1.025, 1.015],
                    y: [0, 4, -8, -5],
                    transition: {
                      duration: 0.42,
                      times: [0, 0.22, 0.68, 1],
                      ease: [0.22, 1, 0.36, 1],
                    },
                  }
                : {
                    opacity: focusedPanel === 'info' ? 0.4 : 1,
                    scale: focusedPanel === 'info' ? 0.97 : 1,
                    filter: focusedPanel === 'info' ? 'blur(1.5px)' : 'blur(0px)',
                    y: 0,
                    transition: { type: 'spring', stiffness: 250, damping: 22 },
                  }
            }
            className={`card-3d-surface group relative overflow-hidden rounded-2xl p-6 backdrop-blur-md sm:p-8 lg:col-span-7 ${
              focusedPanel === 'form' ? 'z-20' : 'z-10'
            }`}
          >
            <AvengerWatermark character="ironman" />
            {transmitted ? (
              <div className="flex h-full min-h-[300px] flex-col items-center justify-center text-center">
                <CheckCircle2 className="h-12 w-12 text-[#00F0FF]" />
                <h4 className="mt-4 font-display text-xl font-bold tracking-wider text-[#FACC15] uppercase">
                  Transmission Received
                </h4>
                <p className="mt-2 max-w-md font-mono text-xs leading-relaxed text-[#F4F4F5]/75">
                  Packet authenticated and logged to {DEVELOPER_PROFILE.codename}&apos;s secure
                  terminal. Expect a response via encrypted uplink.
                </p>
                <div className="mt-6">
                  <MagneticButton onClick={() => setTransmitted(false)} variant="cyan">
                    Send Another Packet
                  </MagneticButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="comms-name"
                      className="mb-2 block font-mono text-xs tracking-widest text-[#FACC15] uppercase"
                    >
                      Agent / Sender Name
                    </label>
                    <input
                      id="comms-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Tony Stark"
                      className="w-full rounded-xl bg-[#050507] px-4 py-3 font-mono text-sm text-white placeholder-white/30 outline-none transition-shadow focus:shadow-[0_0_16px_rgba(250,204,21,0.35)]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="comms-email"
                      className="mb-2 block font-mono text-xs tracking-widest text-[#FACC15] uppercase"
                    >
                      Return Frequency (Email)
                    </label>
                    <input
                      id="comms-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tony@starkindustries.com"
                      className="w-full rounded-xl bg-[#050507] px-4 py-3 font-mono text-sm text-white placeholder-white/30 outline-none transition-shadow focus:shadow-[0_0_16px_rgba(250,204,21,0.35)]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="comms-message"
                    className="mb-2 block font-mono text-xs tracking-widest text-[#FACC15] uppercase"
                  >
                    Encrypted Payload
                  </label>
                  <textarea
                    id="comms-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Enter mission briefing, project inquiry, or security audit scope..."
                    className="w-full resize-none rounded-xl bg-[#050507] px-4 py-3 font-mono text-sm text-white placeholder-white/30 outline-none transition-shadow focus:shadow-[0_0_16px_rgba(250,204,21,0.35)]"
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="font-mono text-[11px] text-[#F4F4F5]/50">
                    AES-256 // STARK-PROTOCOL
                  </span>
                  <MagneticButton type="submit" variant="crimson">
                    <Send className="h-4 w-4" />
                    <span>Transmit Packet</span>
                  </MagneticButton>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
