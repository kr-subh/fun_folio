import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Cpu,
  ExternalLink,
  GitFork,
  Radio,
  ShieldAlert,
  Star,
  Terminal,
} from 'lucide-react';
import {
  POSE_ANTICIPATION_CARD,
  VAULT_FALLBACK_PROJECTS,
  type GitHubRepo,
  type VaultProject,
} from '../data/profile';
import { AvengerWatermark, type AvengerCharacter } from './AvengerWatermark';
import { GlitchHeader } from './HudPrimitives';

const VAULT_CHARACTERS: AvengerCharacter[] = [
  'panther',
  'thor',
  'ironman',
  'strange',
  'widow',
  'cap',
];

const GITHUB_REPOS_ENDPOINT =
  'https://api.github.com/users/kr-subh/repos?sort=updated&per_page=6';

const ACCENT_CYCLE: Array<VaultProject['accent']> = ['cyan', 'gold', 'crimson'];

function mapRepoToVaultProject(repo: GitHubRepo, idx: number): VaultProject {
  const accent = ACCENT_CYCLE[idx % ACCENT_CYCLE.length];
  const homepage = repo.homepage?.trim();

  return {
    id: String(repo.id),
    clearance: `LEVEL ${7 + (idx % 3)} // GITHUB-TELEMETRY`,
    name: repo.name,
    summary: repo.description?.trim() || 'Classified S.H.I.E.L.D. Archive',
    language: repo.language || 'MULTI-STACK',
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    accent,
    htmlUrl: repo.html_url,
    homepage: homepage || undefined,
  };
}

interface ProjectCardProps {
  project: VaultProject;
  index: number;
  isFocused: boolean;
  isDimmed: boolean;
  onFocusStart: () => void;
  onFocusEnd: () => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  isFocused,
  isDimmed,
  onFocusStart,
  onFocusEnd,
}) => {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 14;
    const rotateX = (0.5 - py) * 14;
    setTilt({ rotateX, rotateY });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
    onFocusEnd();
  };

  const glowHover =
    project.accent === 'gold'
      ? 'hover:shadow-[0_18px_50px_rgba(250,204,21,0.24)]'
      : project.accent === 'crimson'
        ? 'hover:shadow-[0_18px_50px_rgba(220,38,38,0.28)]'
        : 'hover:shadow-[0_18px_50px_rgba(0,240,255,0.22)]';

  const clearanceColor =
    project.accent === 'crimson'
      ? 'text-[#DC2626]'
      : project.accent === 'gold'
        ? 'text-[#FACC15]'
        : 'text-[#00F0FF]';

  return (
    <motion.div
      custom={index}
      variants={POSE_ANTICIPATION_CARD}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      style={{ perspective: 1000 }}
    >
      <motion.article
        onMouseEnter={onFocusStart}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={
          isFocused
            ? {
                rotateX: tilt.rotateX,
                rotateY: tilt.rotateY,
                opacity: 1,
                scale: [1, 0.96, 1.05, 1.025],
                y: [0, 5, -12, -7],
                transition: {
                  scale: { duration: 0.44, times: [0, 0.22, 0.68, 1], ease: [0.22, 1, 0.36, 1] },
                  y: { duration: 0.44, times: [0, 0.22, 0.68, 1], ease: [0.22, 1, 0.36, 1] },
                  rotateX: { type: 'spring', stiffness: 230, damping: 20 },
                  rotateY: { type: 'spring', stiffness: 230, damping: 20 },
                },
              }
            : {
                rotateX: tilt.rotateX,
                rotateY: tilt.rotateY,
                opacity: isDimmed ? 0.35 : 1,
                scale: isDimmed ? 0.96 : 1,
                filter: isDimmed ? 'blur(1.5px)' : 'blur(0px)',
                y: 0,
                transition: { type: 'spring', stiffness: 230, damping: 20 },
              }
        }
        className={`card-3d-surface group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 backdrop-blur-md transition-shadow duration-300 ${
          isFocused ? 'z-20' : 'z-10'
        } ${glowHover}`}
      >
        <AvengerWatermark character={VAULT_CHARACTERS[index % VAULT_CHARACTERS.length]} />
        {isFocused && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 -z-10 rounded-xl bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.18),transparent_70%)] blur-xl"
          />
        )}
        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className={`font-mono text-[11px] tracking-[0.2em] uppercase ${clearanceColor}`}>
              {project.clearance}
            </span>

            {/* Telemetry Badges (Borderless) */}
            <div className="flex items-center gap-2 font-mono text-[11px]">
              <span className="inline-flex items-center gap-1 rounded-sm bg-[#050507] px-2 py-0.5 text-[#00F0FF]">
                <Cpu className="h-3 w-3" />
                {project.language}
              </span>
              <span
                title="Stargazers"
                className="inline-flex items-center gap-1 rounded-sm bg-white/8 px-2 py-0.5 text-[#FACC15]"
              >
                <Star className="h-3 w-3" />
                {project.stars}
              </span>
              <span
                title="Forks"
                className="inline-flex items-center gap-1 rounded-sm bg-white/8 px-2 py-0.5 text-[#F4F4F5]"
              >
                <GitFork className="h-3 w-3 text-[#DC2626]" />
                {project.forks}
              </span>
            </div>
          </div>

          <h3 className="break-words font-display text-lg font-bold tracking-wider text-[#FACC15] uppercase sm:text-xl">
            <span className={clearanceColor}>MISSION // </span>
            {project.name}
          </h3>

          <p className="mt-3 text-base leading-relaxed text-[#F4F4F5]/80">{project.summary}</p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 pt-4">
          <a
            href={project.htmlUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#DC2626]/22 px-4 py-2.5 font-hud text-xs font-bold tracking-[0.16em] text-[#FEF08A] uppercase transition-all hover:bg-[#DC2626] hover:text-white"
          >
            <Terminal className="h-3.5 w-3.5" />
            <span>Source Terminal</span>
          </a>

          {project.homepage && (
            <a
              href={project.homepage}
              target={project.homepage.startsWith('#') ? undefined : '_blank'}
              rel={project.homepage.startsWith('#') ? undefined : 'noopener noreferrer'}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#FACC15]/16 px-4 py-2.5 font-hud text-xs font-bold tracking-[0.16em] text-[#FACC15] uppercase transition-all hover:bg-[#FACC15] hover:text-[#000000]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Live Deployment</span>
            </a>
          )}
        </div>
      </motion.article>
    </motion.div>
  );
};

const VaultSkeletonCard: React.FC = () => (
  <div className="card-3d-surface relative h-60 overflow-hidden rounded-2xl p-6">
    <div className="scanline-overlay pointer-events-none absolute inset-0" />
    <div className="scan-sweep-line pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-[#EF4444]/15 to-transparent" />

    <div className="flex items-center justify-between">
      <div className="h-3 w-36 animate-pulse bg-[#EF4444]/20" />
      <div className="h-4 w-24 animate-pulse bg-white/10" />
    </div>
    <div className="mt-5 h-5 w-3/4 animate-pulse bg-white/15" />
    <div className="mt-4 space-y-2">
      <div className="h-3 w-full animate-pulse bg-white/10" />
      <div className="h-3 w-5/6 animate-pulse bg-white/10" />
    </div>
    <div className="mt-10 h-8 w-full animate-pulse bg-[#EF4444]/10" />
  </div>
);

export const ProjectVault: React.FC = () => {
  const [projects, setProjects] = useState<VaultProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);
  const [focusedId, setFocusedId] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchRepositories() {
      try {
        setLoading(true);
        const response = await fetch(GITHUB_REPOS_ENDPOINT, {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' },
        });

        if (!response.ok) {
          throw new Error(`GitHub API status ${response.status}`);
        }

        const repos: GitHubRepo[] = await response.json();
        const filtered = repos
          .filter((repo) => !repo.fork || repo.stargazers_count > 0)
          .sort(
            (a, b) =>
              new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime(),
          )
          .slice(0, 6);

        if (filtered.length === 0) {
          setProjects(VAULT_FALLBACK_PROJECTS);
          setUsingFallback(true);
        } else {
          setProjects(filtered.map(mapRepoToVaultProject));
          setUsingFallback(false);
        }
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        setProjects(VAULT_FALLBACK_PROJECTS);
        setUsingFallback(true);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchRepositories();

    return () => controller.abort();
  }, []);

  return (
    <section id="vault" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <GlitchHeader
            eyebrow="STARK ARCHIVES // PROJECT VAULT"
            title="Classified Deployments"
            accent="crimson"
          />

          <div className="mb-12 inline-flex items-center gap-2 self-start rounded-sm bg-[#1F0B0E]/85 px-3.5 py-1.5 font-mono text-[11px] tracking-wider uppercase sm:self-auto">
            {loading ? (
              <>
                <Radio className="h-3.5 w-3.5 animate-pulse text-[#00F0FF]" />
                <span className="text-[#00F0FF]">SYNCING GITHUB TELEMETRY...</span>
              </>
            ) : usingFallback ? (
              <>
                <ShieldAlert className="h-3.5 w-3.5 text-[#FACC15]" />
                <span className="text-[#FACC15]">LOCAL VAULT ARCHIVE (RATE-LIMIT FALLBACK)</span>
              </>
            ) : (
              <>
                <span className="h-2 w-2 rounded-full bg-[#00F0FF] animate-pulse" />
                <span className="text-[#00F0FF]">LIVE GITHUB UPLINK // kr-subh</span>
              </>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {loading
            ? Array.from({ length: 4 }).map((_, idx) => <VaultSkeletonCard key={idx} />)
            : projects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={idx}
                  isFocused={focusedId === project.id}
                  isDimmed={focusedId !== null && focusedId !== project.id}
                  onFocusStart={() => setFocusedId(project.id)}
                  onFocusEnd={() => setFocusedId(null)}
                />
              ))}
        </div>
      </div>
    </section>
  );
};
