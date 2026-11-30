import React, { Component, Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import { ArrowDownRight, Radio, Terminal } from 'lucide-react';
import { DEVELOPER_PROFILE, POSE_TO_POSE_HOVER } from '../data/profile';
import { AvengerWatermark } from './AvengerWatermark';
import { MagneticButton } from './HudPrimitives';

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/**
 * Interactive 3D J.A.R.V.I.S. Holographic Neural Core with
 * Pose-to-Pose + Anticipation (Wind-Up) startup & click burst.
 */
const JarvisHologram: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const innerLatticeRef = useRef<THREE.Mesh>(null);
  const outerLatticeRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringCRef = useRef<THREE.Mesh>(null);
  const nodesRef = useRef<THREE.Points>(null);

  const nodePositions = useMemo(() => {
    const count = 220;
    const positions = new Float32Array(count * 3);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const r = 1.48;
      positions[i * 3] = Math.cos(theta) * radiusAtY * r;
      positions[i * 3 + 1] = y * r;
      positions[i * 3 + 2] = Math.sin(theta) * radiusAtY * r;
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      // Anticipation wind-up -> pose-to-pose expansion during first 1.1s
      let stageScale = 1;
      if (t < 0.32) {
        // Wind-up compression
        stageScale = THREE.MathUtils.lerp(0.86, 0.72, t / 0.32);
      } else if (t < 0.72) {
        // Explosive pose overshoot
        stageScale = THREE.MathUtils.lerp(0.72, 1.07, (t - 0.32) / 0.4);
      } else if (t < 1.1) {
        // Settle to hero pose
        stageScale = THREE.MathUtils.lerp(1.07, 1, (t - 0.72) / 0.38);
      }
      groupRef.current.scale.setScalar(stageScale);

      const targetX = state.pointer.y * 0.35;
      const targetY = state.pointer.x * 0.45;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        0.06,
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY + Math.sin(t * 0.3) * 0.12,
        0.06,
      );
    }

    const windUpBoost = t < 0.35 ? 2.6 : 1;

    if (coreRef.current) {
      const pulse = 1 + Math.sin(t * 3.4) * 0.08 + Math.sin(t * 7.1) * 0.025;
      coreRef.current.scale.setScalar(pulse);
    }
    if (innerLatticeRef.current) {
      innerLatticeRef.current.rotation.y += delta * 0.28 * windUpBoost;
      innerLatticeRef.current.rotation.x += delta * 0.14 * windUpBoost;
    }
    if (outerLatticeRef.current) {
      outerLatticeRef.current.rotation.y -= delta * 0.18 * windUpBoost;
      outerLatticeRef.current.rotation.z += delta * 0.12 * windUpBoost;
    }
    if (nodesRef.current) {
      nodesRef.current.rotation.y += delta * 0.12;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.42 * windUpBoost;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= delta * 0.35 * windUpBoost;
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.x += delta * 0.25 * windUpBoost;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.55}>
      <group ref={groupRef}>
        <mesh ref={coreRef}>
          <sphereGeometry args={[0.58, 32, 32]} />
          <meshStandardMaterial
            color="#FFFFFF"
            emissive="#FACC15"
            emissiveIntensity={4.8}
            roughness={0.1}
            metalness={0.15}
          />
        </mesh>

        <mesh>
          <sphereGeometry args={[0.84, 24, 24]} />
          <meshBasicMaterial color="#FACC15" transparent opacity={0.28} depthWrite={false} />
        </mesh>

        <mesh ref={innerLatticeRef}>
          <icosahedronGeometry args={[1.08, 2]} />
          <meshBasicMaterial color="#FEF08A" wireframe transparent opacity={0.65} />
        </mesh>

        <mesh ref={outerLatticeRef}>
          <icosahedronGeometry args={[1.48, 2]} />
          <meshBasicMaterial color="#FACC15" wireframe transparent opacity={0.38} />
        </mesh>

        <points ref={nodesRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
          </bufferGeometry>
          <pointsMaterial
            color="#FEF08A"
            size={0.068}
            sizeAttenuation
            transparent
            opacity={1}
          />
        </points>

        <mesh ref={ringARef} rotation={[Math.PI / 2.6, 0.3, 0]}>
          <torusGeometry args={[1.82, 0.018, 12, 96]} />
          <meshBasicMaterial color="#FACC15" transparent opacity={0.9} />
        </mesh>

        <mesh ref={ringBRef} rotation={[-Math.PI / 3.2, -0.4, 0]}>
          <torusGeometry args={[1.98, 0.014, 12, 96]} />
          <meshBasicMaterial color="#EAB308" transparent opacity={0.75} />
        </mesh>

        <mesh ref={ringCRef} rotation={[0.4, Math.PI / 2.2, 0]}>
          <torusGeometry args={[1.66, 0.016, 12, 96]} />
          <meshBasicMaterial color="#FEF08A" transparent opacity={0.82} />
        </mesh>

        <Sparkles count={95} scale={4.0} size={3.0} speed={0.45} color="#FACC15" />
        <Sparkles count={40} scale={3.4} size={2.4} speed={0.3} color="#FEF08A" />
      </group>
    </Float>
  );
};

const JarvisFallback: React.FC = () => (
  <div className="relative flex h-full w-full items-center justify-center">
    <div className="relative flex h-64 w-64 items-center justify-center rounded-full sm:h-72 sm:w-72">
      <div className="absolute inset-10 animate-pulse rounded-full bg-[#FACC15]/18 blur-2xl" />
      <div className="h-28 w-28 animate-pulse rounded-full bg-gradient-to-br from-[#FEF08A] via-[#FACC15] to-[#CA8A04] shadow-[0_0_65px_rgba(250,204,21,0.75)]" />
    </div>
  </div>
);

export const Hero3D: React.FC = () => {
  const [webglReady] = useState(() => detectWebGL());

  return (
    <section
      id="protocol"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left HUD Dossier Column — High-Contrast Staged Pose-to-Pose */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          animate={{ opacity: [0, 0.7, 1, 1], x: [-32, -40, 6, 0] }}
          transition={{ duration: 0.8, times: [0, 0.22, 0.72, 1], ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 lg:col-span-7"
        >
          {/* Soft Z-Black Contrast Scrim behind hero text */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-8 -z-10 rounded-3xl bg-[radial-gradient(ellipse_at_left,rgba(0,0,0,0.96)_0%,rgba(0,0,0,0.75)_65%,transparent_100%)] blur-xl"
          />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="mb-5 inline-flex items-center gap-2.5 rounded-sm bg-[#2A0A0E] px-4 py-2 font-mono text-xs font-semibold tracking-[0.22em] text-[#00F0FF] shadow-[0_0_28px_rgba(0,240,255,0.32)]"
          >
            <Terminal className="h-4 w-4 text-[#FACC15]" />
            <span>MARK-85 DOSSIER // {DEVELOPER_PROFILE.codename}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{
              opacity: [0, 0.8, 1, 1],
              y: [26, 32, -4, 0],
              scale: [0.96, 0.94, 1.02, 1],
            }}
            transition={{
              duration: 0.75,
              delay: 0.14,
              times: [0, 0.2, 0.72, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-display text-4xl leading-tight font-black tracking-wider uppercase drop-shadow-[0_0_28px_rgba(250,204,21,0.45)] sm:text-5xl md:text-6xl lg:text-7xl"
          >
            <span className="block text-[#FEF08A] drop-shadow-[0_0_24px_rgba(250,204,21,0.55)]">
              SUBHASH
            </span>
            <span className="font-cursive block bg-gradient-to-r from-[#FFFFFF] via-[#FEF08A] to-[#FACC15] bg-clip-text text-5xl font-normal tracking-normal normal-case text-transparent drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)] sm:text-6xl md:text-7xl lg:text-8xl">
              Kumar Yadav
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.28 }}
            className="mt-4 font-hud text-lg font-bold tracking-wider text-[#00F0FF] drop-shadow-[0_0_16px_rgba(0,240,255,0.55)] sm:text-xl"
          >
            {DEVELOPER_PROFILE.title}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.36 }}
            className="mt-3 max-w-2xl font-mono text-xs leading-relaxed tracking-wider text-white drop-shadow-[0_2px_12px_rgba(0,0,0,1)] sm:text-sm"
          >
            {DEVELOPER_PROFILE.subhead}
          </motion.p>

          {/* Borderless 3D Telemetry Readout Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{
              opacity: [0, 0.7, 1, 1],
              y: [20, 26, -3, 0],
              scale: [0.95, 0.93, 1.015, 1],
            }}
            transition={{
              duration: 0.7,
              delay: 0.42,
              times: [0, 0.22, 0.72, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={POSE_TO_POSE_HOVER}
            className="card-3d-surface group relative mt-7 grid max-w-xl grid-cols-3 gap-3 overflow-hidden rounded-2xl p-5 backdrop-blur-md"
          >
            <AvengerWatermark character="ironman" />
            <div>
              <div className="font-mono text-[10px] tracking-widest text-[#FEF08A] uppercase">
                Core Stack
              </div>
              <div className="mt-1 font-display text-sm font-bold text-[#00F0FF] drop-shadow-[0_0_10px_rgba(0,240,255,0.6)] sm:text-base">
                REACT // NEXT
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] tracking-widest text-[#FEF08A] uppercase">
                Division
              </div>
              <div className="mt-1 font-display text-sm font-bold text-[#FACC15] drop-shadow-[0_0_10px_rgba(250,204,21,0.6)] sm:text-base">
                AI &amp; CYBERSEC
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] tracking-widest text-[#FEF08A] uppercase">
                Academy
              </div>
              <div className="mt-1 font-display text-sm font-bold text-[#F87171] drop-shadow-[0_0_10px_rgba(248,113,113,0.6)] sm:text-base">
                MIRAI &apos;29
              </div>
            </div>
          </motion.div>

          {/* Quick Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.52 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton href="#vault" variant="cyan">
              <span>Access Vault</span>
              <ArrowDownRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href="#contact" variant="crimson">
              <Radio className="h-4 w-4" />
              <span>Initiate Comms</span>
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Right Borderless 3D J.A.R.V.I.S. Hologram with Stage Spotlight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.84 }}
          animate={{
            opacity: [0, 0.8, 1, 1],
            scale: [0.84, 0.78, 1.04, 1],
          }}
          transition={{
            duration: 0.9,
            delay: 0.2,
            times: [0, 0.25, 0.72, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative h-[380px] w-full sm:h-[450px] lg:col-span-5 lg:h-[520px]"
        >
          {/* Radial Stage Spotlight behind J.A.R.V.I.S. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-6 rounded-full bg-[#FACC15]/22 blur-3xl"
          />

          {webglReady ? (
            <WebGLErrorBoundary fallback={<JarvisFallback />}>
              <Canvas
                dpr={[1, 1.5]}
                camera={{ position: [0, 0, 5.2], fov: 45 }}
                gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
              >
                <ambientLight intensity={0.6} />
                <pointLight position={[5, 5, 5]} intensity={3.0} color="#FACC15" />
                <pointLight position={[-5, -4, 3]} intensity={1.8} color="#FEF08A" />
                <Suspense fallback={null}>
                  <JarvisHologram />
                </Suspense>
                <OrbitControls
                  enableZoom={false}
                  enablePan={false}
                  autoRotate
                  autoRotateSpeed={0.5}
                />
              </Canvas>
            </WebGLErrorBoundary>
          ) : (
            <JarvisFallback />
          )}
        </motion.div>
      </div>
    </section>
  );
};
