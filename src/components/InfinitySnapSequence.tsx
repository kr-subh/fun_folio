import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

const PHASE_TIMINGS = {
  SNAP: 4200,
  COSMIC_EXTRACT: 5400,
  COMPLETE: 7800,
};

interface StoneConfig {
  id: string;
  name: string;
  color: string;
  emissive: string;
  startPos: [number, number, number];
  socketPos: [number, number, number];
  lockStart: number;
  size: number;
}

const STONES: StoneConfig[] = [
  {
    id: 'power',
    name: 'Power',
    color: '#C084FC',
    emissive: '#A855F7',
    startPos: [-3.4, 2.2, 1.8],
    socketPos: [-0.34, 0.56, 0.2],
    lockStart: 0.45,
    size: 0.08,
  },
  {
    id: 'space',
    name: 'Space',
    color: '#60A5FA',
    emissive: '#3B82F6',
    startPos: [3.2, 2.4, 1.4],
    socketPos: [-0.11, 0.6, 0.22],
    lockStart: 1.0,
    size: 0.08,
  },
  {
    id: 'reality',
    name: 'Reality',
    color: '#F87171',
    emissive: '#EF4444',
    startPos: [-3.6, -1.5, 2.0],
    socketPos: [0.12, 0.59, 0.22],
    lockStart: 1.55,
    size: 0.08,
  },
  {
    id: 'soul',
    name: 'Soul',
    color: '#FB923C',
    emissive: '#F97316',
    startPos: [3.5, -1.7, 1.9],
    socketPos: [0.34, 0.53, 0.19],
    lockStart: 2.1,
    size: 0.08,
  },
  {
    id: 'time',
    name: 'Time',
    color: '#34D399',
    emissive: '#10B981',
    startPos: [-2.6, 0.2, 3.0],
    socketPos: [0.54, 0.06, 0.22],
    lockStart: 2.65,
    size: 0.085,
  },
  {
    id: 'mind',
    name: 'Mind',
    color: '#FEF08A',
    emissive: '#FACC15',
    startPos: [0.2, 3.3, 2.2],
    socketPos: [0.0, 0.22, 0.24],
    lockStart: 3.2,
    size: 0.13,
  },
];

/**
 * Web Audio API synthesizer for stone chimes, finger snap, and cosmic energy release.
 */
function playInfinityAudio(cue: 'stone' | 'snap' | 'cosmic', muted: boolean) {
  if (muted || typeof window === 'undefined') return;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;

  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    if (cue === 'stone') {
      [520, 780, 1040, 1300, 1560, 1980].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        const t = now + 0.55 + i * 0.55;
        osc.frequency.setValueAtTime(freq, t);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.15, t + 0.32);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.exponentialRampToValueAtTime(0.06, t + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.42);
      });
    } else if (cue === 'snap') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1850, now);
      osc.frequency.exponentialRampToValueAtTime(52, now + 0.2);
      gain.gain.setValueAtTime(0.26, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    } else if (cue === 'cosmic') {
      [220, 330, 440, 660].forEach((freq) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.6, now + 1.6);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.04, now + 0.4);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.8);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 1.85);
      });
    }

    setTimeout(() => {
      if (ctx.state !== 'closed') {
        ctx.close().catch(() => {});
      }
    }, 2600);
  } catch {
    // Ignore autoplay blocks
  }
}

/**
 * Individual 3D Infinity Stone gliding smoothly from orbital space into its socket.
 */
const FlyingStone: React.FC<{ stone: StoneConfig; snapped: boolean }> = ({
  stone,
  snapped,
}) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const m = meshRef.current;
    if (!m) return;
    const t = state.clock.elapsedTime;

    if (t < stone.lockStart) {
      const swirlAngle = t * 1.1 + stone.lockStart * 2.5;
      const preT = t / stone.lockStart;
      m.position.set(
        THREE.MathUtils.lerp(stone.startPos[0], stone.startPos[0] * 0.62, preT) +
          Math.cos(swirlAngle) * 0.28,
        THREE.MathUtils.lerp(stone.startPos[1], stone.startPos[1] * 0.62, preT) +
          Math.sin(swirlAngle) * 0.28,
        THREE.MathUtils.lerp(stone.startPos[2], stone.startPos[2] * 0.72, preT),
      );
      m.rotation.x += 0.024;
      m.rotation.y += 0.032;
    } else {
      const lockElapsed = Math.min((t - stone.lockStart) / 1.05, 1);
      const eased =
        lockElapsed < 0.5
          ? 16 * Math.pow(lockElapsed, 5)
          : 1 - Math.pow(-2 * lockElapsed + 2, 5) / 2;

      m.position.set(
        THREE.MathUtils.lerp(stone.startPos[0] * 0.62, stone.socketPos[0], eased),
        THREE.MathUtils.lerp(stone.startPos[1] * 0.62, stone.socketPos[1], eased),
        THREE.MathUtils.lerp(stone.startPos[2] * 0.72, stone.socketPos[2], eased),
      );
      m.rotation.x = THREE.MathUtils.lerp(m.rotation.x, 0, 0.08);
      m.rotation.y = THREE.MathUtils.lerp(m.rotation.y, 0, 0.08);
      const pulse = snapped ? 1.25 + Math.sin(t * 7) * 0.12 : 1 + Math.sin(t * 3.5) * 0.05;
      m.scale.setScalar(pulse);
    }
  });

  return (
    <mesh ref={meshRef}>
      <octahedronGeometry args={[stone.size, 1]} />
      <meshStandardMaterial
        color={stone.color}
        emissive={stone.emissive}
        emissiveIntensity={3.6}
        roughness={0.1}
        metalness={0.2}
      />
    </mesh>
  );
};

interface FingerProps {
  basePos: [number, number, number];
  lengthScale?: number;
  baseCurl?: number;
  snapCurl?: number;
  snapped: boolean;
  goldMat: THREE.Material;
  trimMat: THREE.Material;
}

/**
 * Anatomical 3-phalanx articulated Gauntlet finger with knuckle, PIP, and DIP joints.
 */
const ArticulatedFinger: React.FC<FingerProps> = ({
  basePos,
  lengthScale = 1,
  baseCurl = 0.14,
  snapCurl = 0.2,
  snapped,
  goldMat,
  trimMat,
}) => {
  const proximalRef = useRef<THREE.Group>(null);
  const middleRef = useRef<THREE.Group>(null);
  const distalRef = useRef<THREE.Group>(null);

  useFrame(() => {
    const target = snapped ? snapCurl : baseCurl;
    if (proximalRef.current) {
      proximalRef.current.rotation.x = THREE.MathUtils.lerp(
        proximalRef.current.rotation.x,
        target,
        0.075,
      );
    }
    if (middleRef.current) {
      middleRef.current.rotation.x = THREE.MathUtils.lerp(
        middleRef.current.rotation.x,
        target * 1.15,
        0.075,
      );
    }
    if (distalRef.current) {
      distalRef.current.rotation.x = THREE.MathUtils.lerp(
        distalRef.current.rotation.x,
        target * 0.9,
        0.075,
      );
    }
  });

  return (
    <group position={basePos} scale={[1, lengthScale, 1]}>
      {/* Knuckle Sphere */}
      <mesh material={trimMat}>
        <sphereGeometry args={[0.095, 16, 16]} />
      </mesh>
      {/* Proximal Phalanx */}
      <group ref={proximalRef}>
        <mesh position={[0, 0.17, 0]} material={goldMat}>
          <cylinderGeometry args={[0.076, 0.088, 0.34, 16]} />
        </mesh>
        {/* PIP Joint */}
        <group ref={middleRef} position={[0, 0.35, 0]}>
          <mesh material={trimMat}>
            <sphereGeometry args={[0.078, 14, 14]} />
          </mesh>
          <mesh position={[0, 0.13, 0]} material={goldMat}>
            <cylinderGeometry args={[0.066, 0.075, 0.26, 16]} />
          </mesh>
          {/* DIP Joint + Tapered Fingertip */}
          <group ref={distalRef} position={[0, 0.27, 0]}>
            <mesh material={trimMat}>
              <sphereGeometry args={[0.068, 12, 12]} />
            </mesh>
            <mesh position={[0, 0.1, 0]} material={goldMat}>
              <capsuleGeometry args={[0.056, 0.12, 8, 14]} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
};

/**
 * Sculpted Anatomical 3D Infinity Gauntlet + Cosmic Energy Extraction on Snap.
 */
const GauntletCosmicScene: React.FC<{ phase: number }> = ({ phase }) => {
  const gauntletRef = useRef<THREE.Group>(null);
  const thumbRef = useRef<THREE.Group>(null);
  const thumbTipRef = useRef<THREE.Group>(null);
  const cosmicWavesRef = useRef<THREE.Group>(null);
  const ringRefs = useRef<Array<THREE.Mesh | null>>([]);

  const goldMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#D97706',
        metalness: 0.94,
        roughness: 0.18,
      }),
    [],
  );

  const goldTrimMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#FACC15',
        metalness: 0.96,
        roughness: 0.12,
      }),
    [],
  );

  const darkSocketMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#18181B',
        metalness: 0.85,
        roughness: 0.35,
      }),
    [],
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    // Gentle heroic float & slight tilt
    if (gauntletRef.current) {
      gauntletRef.current.rotation.y = Math.sin(t * 0.42) * 0.2;
      gauntletRef.current.rotation.x = Math.sin(t * 0.55) * 0.06;
      gauntletRef.current.position.y = Math.sin(t * 0.95) * 0.05 - 0.28;
    }

    // Anatomical Thumb Snap Motion
    if (thumbRef.current && thumbTipRef.current) {
      const targetZ = phase >= 2 ? 0.62 : 0.08;
      const targetTipX = phase >= 2 ? 0.55 : 0.12;
      thumbRef.current.rotation.z = THREE.MathUtils.lerp(
        thumbRef.current.rotation.z,
        targetZ,
        0.075,
      );
      thumbTipRef.current.rotation.x = THREE.MathUtils.lerp(
        thumbTipRef.current.rotation.x,
        targetTipX,
        0.075,
      );
    }

    // Cosmic Energy Extraction Rings expanding outward from Gauntlet on Snap
    if (cosmicWavesRef.current) {
      if (phase >= 2) {
        cosmicWavesRef.current.visible = true;
        ringRefs.current.forEach((ring, idx) => {
          if (!ring) return;
          const targetScale = phase >= 3 ? 9.5 + idx * 1.4 : 4.2 + idx * 0.8;
          const next = THREE.MathUtils.lerp(ring.scale.x, targetScale, 0.032);
          ring.scale.setScalar(next);
          ring.rotation.z += delta * (idx % 2 === 0 ? 0.8 : -0.6);
        });
      } else {
        cosmicWavesRef.current.visible = false;
        ringRefs.current.forEach((ring) => ring?.scale.setScalar(0.15));
      }
    }
  });

  return (
    <>
      <ambientLight intensity={0.42} />
      <directionalLight position={[4, 6, 5]} intensity={2.6} color="#FFFBEB" />
      <directionalLight position={[-5, 2, -4]} intensity={1.5} color="#FACC15" />
      <pointLight position={[0, 0.6, 2.4]} intensity={phase >= 2 ? 6.5 : 2.3} color="#FACC15" />

      {/* Anatomical 3D Infinity Gauntlet */}
      <group ref={gauntletRef} position={[0, -0.28, 0]}>
        {/* Sculpted Tapered Forearm & Armor Plates */}
        <mesh position={[0, -0.82, 0]} material={goldMat}>
          <cylinderGeometry args={[0.37, 0.3, 1.12, 24]} />
        </mesh>
        <mesh position={[0, -0.34, 0]} material={goldTrimMat}>
          <torusGeometry args={[0.38, 0.04, 14, 32]} />
        </mesh>
        <mesh position={[0, -0.82, 0.24]} material={goldTrimMat}>
          <boxGeometry args={[0.26, 0.72, 0.1]} />
        </mesh>

        {/* Contoured Metacarpal Palm (rounded capsule-like sculpted hand) */}
        <mesh position={[0, 0.16, 0]} scale={[1.05, 1, 0.5]} material={goldMat}>
          <cylinderGeometry args={[0.45, 0.38, 0.78, 24]} />
        </mesh>
        {/* Knuckle Guard Ridge */}
        <mesh position={[0, 0.54, 0.06]} rotation={[0, 0, Math.PI / 2]} material={goldTrimMat}>
          <capsuleGeometry args={[0.09, 0.72, 8, 16]} />
        </mesh>

        {/* Mind Stone Center Socket */}
        <mesh position={[0, 0.22, 0.22]} rotation={[Math.PI / 2, 0, 0]} material={darkSocketMat}>
          <cylinderGeometry args={[0.16, 0.16, 0.05, 20]} />
        </mesh>

        {/* 4 Knuckle Stone Sockets */}
        {[-0.34, -0.11, 0.12, 0.34].map((xPos, idx) => (
          <mesh
            key={idx}
            position={[xPos, 0.56 - idx * 0.01, 0.19]}
            rotation={[Math.PI / 2, 0, 0]}
            material={darkSocketMat}
          >
            <cylinderGeometry args={[0.09, 0.09, 0.05, 16]} />
          </mesh>
        ))}

        {/* 4 Articulated Anatomical Fingers (Index, Middle, Ring, Pinky) */}
        <ArticulatedFinger
          basePos={[-0.34, 0.58, 0.03]}
          lengthScale={0.96}
          baseCurl={0.14}
          snapCurl={0.22}
          snapped={phase >= 2}
          goldMat={goldMat}
          trimMat={goldTrimMat}
        />
        <ArticulatedFinger
          basePos={[-0.11, 0.62, 0.04]}
          lengthScale={1.08}
          baseCurl={0.12}
          snapCurl={0.85}
          snapped={phase >= 2}
          goldMat={goldMat}
          trimMat={goldTrimMat}
        />
        <ArticulatedFinger
          basePos={[0.12, 0.6, 0.04]}
          lengthScale={1.0}
          baseCurl={0.16}
          snapCurl={1.05}
          snapped={phase >= 2}
          goldMat={goldMat}
          trimMat={goldTrimMat}
        />
        <ArticulatedFinger
          basePos={[0.34, 0.54, 0.02]}
          lengthScale={0.82}
          baseCurl={0.2}
          snapCurl={1.15}
          snapped={phase >= 2}
          goldMat={goldMat}
          trimMat={goldTrimMat}
        />

        {/* Opposable 2-Segment Anatomical Thumb & Time Stone Socket */}
        <group ref={thumbRef} position={[0.42, -0.02, 0.1]} rotation={[0.15, -0.35, -0.45]}>
          <mesh material={goldTrimMat}>
            <sphereGeometry args={[0.11, 16, 16]} />
          </mesh>
          <mesh position={[0.12, 0.08, 0.12]} rotation={[Math.PI / 2, 0, 0]} material={darkSocketMat}>
            <cylinderGeometry args={[0.095, 0.095, 0.05, 16]} />
          </mesh>
          <mesh position={[0.08, 0.18, 0.04]} rotation={[0, 0, -0.35]} material={goldMat}>
            <cylinderGeometry args={[0.085, 0.1, 0.34, 16]} />
          </mesh>
          <group ref={thumbTipRef} position={[0.16, 0.34, 0.06]}>
            <mesh material={goldTrimMat}>
              <sphereGeometry args={[0.082, 14, 14]} />
            </mesh>
            <mesh position={[0.03, 0.14, 0]} material={goldMat}>
              <capsuleGeometry args={[0.068, 0.14, 8, 14]} />
            </mesh>
          </group>
        </group>

        {/* 6 Flying & Socket-Locking Infinity Stones */}
        {STONES.map((stone) => (
          <FlyingStone key={stone.id} stone={stone} snapped={phase >= 2} />
        ))}
      </group>

      {/* Cosmic Energy Extracted From Gauntlet on Snap (6 Stone Colors) */}
      <group ref={cosmicWavesRef} position={[0, 0.1, 0.2]} visible={false}>
        {['#FACC15', '#A855F7', '#3B82F6', '#EF4444', '#10B981', '#F97316'].map((col, idx) => (
          <mesh
            key={col}
            ref={(el) => {
              ringRefs.current[idx] = el;
            }}
            rotation={[idx * 0.28, idx * 0.22, 0]}
            scale={0.15}
          >
            <torusGeometry args={[0.55, 0.022, 12, 72]} />
            <meshBasicMaterial color={col} transparent opacity={0.78} />
          </mesh>
        ))}

        {/* Extracted Cosmic Particle Storm */}
        <Sparkles count={110} scale={6.5} size={3.2} speed={0.85} color="#FACC15" />
        <Sparkles count={70} scale={6.2} size={2.8} speed={0.75} color="#A855F7" />
        <Sparkles count={70} scale={6.2} size={2.8} speed={0.75} color="#3B82F6" />
        <Sparkles count={70} scale={6.2} size={2.8} speed={0.75} color="#EF4444" />
        <Sparkles count={60} scale={6.0} size={2.6} speed={0.7} color="#10B981" />
      </group>

      <Sparkles count={60} scale={5.2} size={2.0} speed={0.22} color="#FACC15" />
    </>
  );
};

export const InfinitySnapSequence: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [phase, setPhase] = useState(1);
  const [muted, setMuted] = useState(false);
  const [statusText, setStatusText] = useState('SUMMONING THE SIX INFINITY STONES...');
  const mutedRef = useRef(muted);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  const finishSequence = useCallback(() => {
    try {
      sessionStorage.setItem('infinity_snap_completed', 'true');
    } catch {
      // Ignore storage restrictions
    }
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finishSequence();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finishSequence]);

  useEffect(() => {
    playInfinityAudio('stone', mutedRef.current);

    const tSnap = setTimeout(() => {
      setPhase(2);
      setStatusText('ALL STONES LOCKED // INITIATING THE SNAP');
      playInfinityAudio('snap', mutedRef.current);
    }, PHASE_TIMINGS.SNAP);

    const tCosmic = setTimeout(() => {
      setPhase(3);
      setStatusText('EXTRACTING COSMIC ENERGY // MANIFESTING REALITY...');
      playInfinityAudio('cosmic', mutedRef.current);
    }, PHASE_TIMINGS.COSMIC_EXTRACT);

    const tDone = setTimeout(() => {
      finishSequence();
    }, PHASE_TIMINGS.COMPLETE);

    return () => {
      clearTimeout(tSnap);
      clearTimeout(tCosmic);
      clearTimeout(tDone);
    };
  }, [finishSequence]);

  return (
    <motion.div
      key="infinity-snap-sequence"
      initial={{ opacity: 1, scale: 1 }}
      exit={{
        opacity: 0,
        scale: 1.25,
        transition: { duration: 1.15, ease: [0.16, 1, 0.3, 1] },
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#000000] text-[#FCA5A5] select-none"
    >
      {/* Top Controls: Mute Toggle & Skip Sequence [ESC] */}
      <div className="absolute top-5 left-5 right-5 z-40 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setMuted((prev) => !prev)}
          aria-label={muted ? 'Unmute snap audio' : 'Mute snap audio'}
          className="inline-flex items-center gap-2 rounded-sm bg-[#0C0C10]/85 px-3 py-1.5 font-mono text-[11px] tracking-widest text-[#FCA5A5] transition-colors hover:bg-[#EF4444]/20 cursor-pointer"
        >
          {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          <span>{muted ? 'AUDIO: MUTED' : 'AUDIO: ONLINE'}</span>
        </button>

        <button
          type="button"
          onClick={finishSequence}
          className="rounded-sm bg-[#0C0C10]/85 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.2em] text-[#F4F4F5] transition-colors hover:bg-[#EF4444] hover:text-white cursor-pointer"
        >
          SKIP SEQUENCE [ESC]
        </button>
      </div>

      {/* 3D Anatomical Gauntlet + Flying Stones + Cosmic Energy Extraction */}
      <div className="relative z-10 h-[440px] w-full max-w-3xl sm:h-[520px]">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.25, 4.7], fov: 44 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <Suspense fallback={null}>
            <GauntletCosmicScene phase={phase} />
          </Suspense>
        </Canvas>
      </div>

      {/* Status Telemetry */}
      <div className="relative z-20 flex flex-col items-center px-4 text-center">
        <motion.div
          key={statusText}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="font-mono text-xs tracking-[0.22em] text-[#FCA5A5] uppercase sm:text-sm"
        >
          {statusText}
        </motion.div>
      </div>

      {/* Cosmic Energy Extraction Bloom */}
      {phase >= 2 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.25 }}
          animate={{ opacity: phase >= 3 ? [0.7, 0.9, 0] : 0.75, scale: phase >= 3 ? 3.4 : 2.2 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ mixBlendMode: 'screen' }}
          className="pointer-events-none absolute inset-0 z-40 rounded-full bg-[radial-gradient(circle,#FFFFFF_0%,#FACC15_28%,#A855F7_50%,#3B82F6_68%,transparent_82%)]"
        />
      )}
    </motion.div>
  );
};
