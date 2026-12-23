export interface CareerRole {
  id: string;
  title: string;
  department: 'Engineering' | 'Design' | 'Growth & Media';
  type: 'Full-Time' | 'Contract / Project' | 'Internship';
  location: 'Remote / Hybrid' | 'Remote';
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

export const careerBenefits = [
  {
    title: 'Modern Tech Stack',
    description: 'Work with TypeScript, React, Next.js, Flutter, Node.js, Python, and cloud-native workflows.',
  },
  {
    title: 'Ownership & Impact',
    description: 'As a focused startup, every contributor shapes real architecture, UI craft, and product decisions.',
  },
  {
    title: 'Flexible Collaboration',
    description: 'Outcome-oriented schedules with clear communication and respect for deep focus time.',
  },
  {
    title: 'Continuous Learning',
    description: 'Hands-on exposure across web, mobile, cloud, AI integrations, and design systems.',
  },
];

export const openRolesData: CareerRole[] = [
  {
    id: 'frontend-engineer',
    title: 'Frontend Engineer (React / TypeScript)',
    department: 'Engineering',
    type: 'Full-Time',
    location: 'Remote / Hybrid',
    summary:
      'Build responsive, accessible, and animated web interfaces using React, TypeScript, Tailwind CSS, and Framer Motion.',
    responsibilities: [
      'Translate Figma design systems into clean, reusable React components',
      'Collaborate with backend engineers on REST/GraphQL API integrations',
      'Ensure cross-browser responsiveness, accessibility, and fast load times',
    ],
    requirements: [
      'Strong command of React, TypeScript, and modern CSS / Tailwind CSS',
      'Eye for visual detail, typography, spacing, and smooth motion',
      'Familiarity with Git workflows and component-driven architecture',
    ],
  },
  {
    id: 'fullstack-developer',
    title: 'Full-Stack Developer (Node.js / Python)',
    department: 'Engineering',
    type: 'Full-Time',
    location: 'Remote / Hybrid',
    summary:
      'Architect and ship end-to-end web applications, secure APIs, and database-backed software solutions.',
    responsibilities: [
      'Design clean relational/NoSQL schemas with PostgreSQL or MongoDB',
      'Build reliable backend APIs with Node.js or Python alongside React frontends',
      'Set up containerized deployments, environment configs, and automated checks',
    ],
    requirements: [
      'Experience building full-stack web apps with TypeScript and Node.js or Python',
      'Understanding of authentication, security best practices, and SQL/NoSQL modeling',
      'Clear written communication and pragmatic problem-solving',
    ],
  },
  {
    id: 'ui-ux-designer',
    title: 'UI/UX & Brand Designer',
    department: 'Design',
    type: 'Contract / Project',
    location: 'Remote',
    summary:
      'Craft intuitive web/mobile interfaces, design systems, and crisp brand & brochure visuals in Figma.',
    responsibilities: [
      'Create wireframes, interactive prototypes, and polished UI screens',
      'Design brand marks, marketing graphics, and structured digital brochures',
      'Maintain consistent spacing, color tokens, and developer-friendly handoff specs',
    ],
    requirements: [
      'Strong portfolio showcasing web/mobile UI design and visual systems',
      'Proficiency in Figma, vector graphics, and layout typography',
      'Understanding of responsive grid systems and web accessibility',
    ],
  },
  {
    id: 'mobile-app-developer',
    title: 'Mobile Application Developer (Flutter / React Native)',
    department: 'Engineering',
    type: 'Contract / Project',
    location: 'Remote',
    summary:
      'Develop smooth cross-platform iOS and Android applications integrated with modern cloud backends.',
    responsibilities: [
      'Build responsive mobile views, state management, and offline-friendly caching',
      'Integrate push notifications, authentication, and REST APIs',
      'Prepare clean release builds for App Store and Google Play testing',
    ],
    requirements: [
      'Hands-on experience with Flutter or React Native',
      'Understanding of mobile UI ergonomics and performance profiling',
      'Ability to collaborate closely with UI/UX designers and backend developers',
    ],
  },
];
