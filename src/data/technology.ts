export interface TechCategory {
  id: string;
  label: string;
  description: string;
  items: {
    name: string;
    role: string;
  }[];
}

export const techCategories: TechCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    description: 'Fast, accessible, and responsive web interfaces engineered with strict type safety.',
    items: [
      { name: 'React', role: 'Component UI Architecture' },
      { name: 'TypeScript', role: 'End-to-End Type Safety' },
      { name: 'Next.js', role: 'SSR, Routing & SEO' },
      { name: 'Tailwind CSS', role: 'Design System Styling' },
      { name: 'Framer Motion', role: 'Fluid UI Choreography' },
      { name: 'HTML5 / CSS3', role: 'Semantic Web Standards' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    description: 'Resilient APIs, microservices, and business logic built for clarity and throughput.',
    items: [
      { name: 'Node.js', role: 'Event-Driven APIs' },
      { name: 'Python', role: 'APIs, Data & Automation' },
      { name: 'Java', role: 'Enterprise Backend Services' },
      { name: '.NET', role: 'Structured Corporate Systems' },
      { name: 'Express / FastAPI', role: 'REST & Microservice Routing' },
      { name: 'GraphQL / REST', role: 'Clean Contract Design' },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile',
    description: 'Cross-platform mobile apps delivering smooth native-like experiences on iOS and Android.',
    items: [
      { name: 'Flutter', role: 'High-FPS Cross-Platform UI' },
      { name: 'React Native', role: 'Unified JS/TS Mobile Apps' },
      { name: 'iOS / Android', role: 'Store-Ready Builds' },
      { name: 'Firebase Messaging', role: 'Real-Time Push Alerts' },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & DevOps',
    description: 'Automated deployment pipelines, containerized environments, and reliable cloud hosting.',
    items: [
      { name: 'AWS', role: 'Scalable Cloud Infrastructure' },
      { name: 'Azure', role: 'Enterprise Cloud Services' },
      { name: 'Docker', role: 'Reproducible Containers' },
      { name: 'GitHub Actions', role: 'CI/CD Automation' },
      { name: 'Nginx / Cloudflare', role: 'Edge Security & Routing' },
      { name: 'Firebase Hosting', role: 'Rapid App Deployment' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    description: 'Reliable relational and NoSQL data stores modeled for integrity and fast queries.',
    items: [
      { name: 'PostgreSQL', role: 'Relational Data Integrity' },
      { name: 'MongoDB', role: 'Flexible Document Storage' },
      { name: 'Firebase Firestore', role: 'Real-Time Synced Data' },
      { name: 'Redis', role: 'High-Speed Caching' },
    ],
  },
  {
    id: 'ai',
    label: 'AI & Automation',
    description: 'Practical AI integrations, semantic search, and workflow automation with clear guardrails.',
    items: [
      { name: 'LLM APIs', role: 'Assistants & Summarization' },
      { name: 'RAG Pipelines', role: 'Knowledge-Grounded Search' },
      { name: 'Python Automation', role: 'Scheduled & Event Workflows' },
      { name: 'Webhook Orchestration', role: 'Cross-App Synchronization' },
    ],
  },
  {
    id: 'design',
    label: 'Design Tools',
    description: 'Collaborative design systems, interactive prototypes, and crisp visual media production.',
    items: [
      { name: 'Figma', role: 'UI/UX & Design Systems' },
      { name: 'Vector & SVG', role: 'Scalable Brand Assets' },
      { name: 'Motion & Video', role: 'Product Reels & Explainers' },
      { name: 'Print & PDF Prep', role: 'Brochures & Profiles' },
    ],
  },
];

export const marqueeTechnologies: string[] = [
  'React',
  'TypeScript',
  'Next.js',
  'Node.js',
  'Python',
  'Flutter',
  'React Native',
  'Java',
  '.NET',
  'PostgreSQL',
  'MongoDB',
  'AWS',
  'Azure',
  'Docker',
  'Figma',
  'Firebase',
];
