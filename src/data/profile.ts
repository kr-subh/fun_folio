/**
 * Shared Pose-to-Pose + Anticipation (Wind-Up) motion variants.
 */
export const POSE_ANTICIPATION_CARD = {
  hidden: { opacity: 0, y: 36, scale: 0.94 },
  visible: (idx = 0) => ({
    opacity: [0, 0.7, 1, 1],
    y: [36, 44, -6, 0],
    scale: [0.94, 0.9, 1.025, 1],
    transition: {
      duration: 0.75,
      delay: idx * 0.1,
      times: [0, 0.22, 0.72, 1],
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

/**
 * Unified Pose-to-Pose hover keyframes (Rest -> Anticipation -> Overshoot -> Settled).
 */
export const POSE_TO_POSE_HOVER = {
  scale: [1, 0.96, 1.045, 1.025],
  y: [0, 5, -11, -6],
  transition: {
    duration: 0.42,
    times: [0, 0.22, 0.68, 1],
    ease: [0.22, 1, 0.36, 1] as const,
  },
};

export interface SkillModule {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  accent: 'cyan' | 'gold' | 'crimson';
  specs: string[];
  telemetry: number;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  updated_at: string;
}

export interface VaultProject {
  id: string;
  clearance: string;
  name: string;
  summary: string;
  language: string;
  stars: number;
  forks: number;
  accent: 'cyan' | 'crimson' | 'gold';
  htmlUrl: string;
  homepage?: string;
}

export const DEVELOPER_PROFILE = {
  name: 'Subhash Kumar Yadav',
  codename: 'AGENT-S.K.Y.',
  title: 'Full-Stack Developer & Security Researcher | React Specialist',
  subhead: 'Architecting Web Realities | Breaching Digital Barriers | Class of 2029',
  education: {
    institution: 'Mirai School of Technology',
    graduationYear: 2029,
    startYear: 2025,
    degree: 'B.Tech in Computer Science & Emerging Tech',
    location: 'India // Sector-07',
  },
  contact: {
    email: 'subhashhkumarr1116@gmail.com',
    phone: '+91 8955125916',
    github: 'https://github.com/kr-subh',
    linkedin: 'https://www.linkedin.com/in/subhashkumar777/',
  },
  creed:
    "Loyalty is a two-way street. If I'm asking for it from you, then you're getting it from me.",
} as const;

export const TRI_CORE_MODULES: SkillModule[] = [
  {
    id: 'fullstack',
    code: 'MARK-XLII // CORE-01',
    title: 'Full-Stack Mastery',
    subtitle: 'React.js • Node.js • Next.js • Modern Web Architectures',
    description:
      'Specialized in the React ecosystem, reactive state engines, component lifecycles, and resilient distributed microservices built for production scale.',
    accent: 'cyan',
    specs: ['React 19 / TypeScript', 'Next.js App Router', 'Node.js & REST/GraphQL', 'Tailwind & Framer Motion'],
    telemetry: 96,
  },
  {
    id: 'ai',
    code: 'J.A.R.V.I.S // CORE-02',
    title: 'Artificial Intelligence',
    subtitle: 'Agentic Workflows • LLMs • Neural Networks',
    description:
      'Engineering autonomous multi-agent workflows, LLM orchestration pipelines, and intelligent web interfaces that reason, adapt, and execute in real time.',
    accent: 'gold',
    specs: ['Agentic Tool-Use', 'LLM Orchestration', 'RAG & Vector Search', 'Neural Model Pipelines'],
    telemetry: 91,
  },
  {
    id: 'security',
    code: 'S.H.I.E.L.D // CORE-03',
    title: 'Cybersecurity & Hacking',
    subtitle: 'Penetration Testing • Network Security • Zero-Day Research',
    description:
      'Adversarial threat analysis, digital defense hardening, vulnerability assessment, and exploit auditing to secure modern web & cloud perimeters.',
    accent: 'crimson',
    specs: ['Web & API Pentesting', 'Network Traffic Auditing', 'OWASP / Exploit Analysis', 'Zero-Trust Hardening'],
    telemetry: 93,
  },
];

export const VAULT_FALLBACK_PROJECTS: VaultProject[] = [
  {
    id: 'fallback-fullstack',
    clearance: 'LEVEL 6 // FULL-STACK',
    name: 'stark-react-command-ui',
    summary:
      'Full-Stack React App: High-throughput reactive dashboard with TypeScript microservices, real-time WebSocket telemetry, and modular HUD components.',
    language: 'TypeScript',
    stars: 18,
    forks: 4,
    accent: 'cyan',
    htmlUrl: 'https://github.com/kr-subh',
    homepage: '#contact',
  },
  {
    id: 'fallback-ai',
    clearance: 'LEVEL 7 // AGENTIC AI',
    name: 'jarvis-autonomous-agent',
    summary:
      'AI Autonomous Agent: Multi-step LLM orchestration engine with tool-calling guardrails, vector memory retrieval, and automated task execution.',
    language: 'Python',
    stars: 24,
    forks: 6,
    accent: 'gold',
    htmlUrl: 'https://github.com/kr-subh',
    homepage: '#contact',
  },
  {
    id: 'fallback-security',
    clearance: 'LEVEL 8 // OFFENSIVE SEC',
    name: 'shield-audit-sentinel',
    summary:
      'Security Audit Tool: Automated reconnaissance and attack-surface scanner detecting misconfigured CORS, JWT weaknesses, and exposed API endpoints.',
    language: 'Python',
    stars: 31,
    forks: 9,
    accent: 'crimson',
    htmlUrl: 'https://github.com/kr-subh',
  },
];
