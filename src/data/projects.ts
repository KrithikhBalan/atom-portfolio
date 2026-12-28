export interface ProjectItem {
  slug: string;
  title: string;
  isSample: boolean;
  sampleLabel: string;
  category: 'Web Applications' | 'Mobile Apps' | 'Enterprise Software' | 'UI/UX & Branding';
  deviceType: 'browser' | 'phone' | 'hybrid';
  accentColor: string;
  shortDescription: string;
  overview: string;
  scope: string[];
  capabilitiesDemonstrated: string[];
  techStack: string[];
  imageUrl?: string;
}

/**
 * Sample Projects clearly marked as placeholder showcases demonstrating capabilities.
 * Replace with real client case studies and screenshots in `/public/projects/...` as projects ship.
 */
export const projectsData: ProjectItem[] = [
  {
    slug: 'operations-analytics-portal-sample',
    title: 'Unified Operations & Analytics Portal',
    isSample: true,
    sampleLabel: 'Sample Project',
    category: 'Web Applications',
    deviceType: 'browser',
    accentColor: '#F5C451',
    shortDescription:
      'A sample full-stack SaaS operations dashboard demonstrating real-time workflow tracking, role-based access, and modular reporting.',
    overview:
      'This sample architecture showcases how Smart Intelligent Solution designs and engineers multi-role web portals. Built with clean component patterns, fast filtering, and responsive data tables, it serves as a reference blueprint for operations, logistics, or service-management web platforms.',
    scope: [
      'Responsive dashboard UI with dark/light clarity and accessible contrast',
      'Role-based navigation, permission guards, and audit trail views',
      'Modular REST API integration with optimistic UI updates',
    ],
    capabilitiesDemonstrated: [
      'Component-driven React & TypeScript architecture',
      'Interactive charts, status filters, and export-ready tables',
      'Scalable multi-tenant data modeling with PostgreSQL',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
  },
  {
    slug: 'service-booking-mobile-app-sample',
    title: 'On-Demand Service & Booking Mobile App',
    isSample: true,
    sampleLabel: 'Sample Project',
    category: 'Mobile Apps',
    deviceType: 'phone',
    accentColor: '#D99B26',
    shortDescription:
      'A sample cross-platform mobile application concept featuring intuitive appointment scheduling, live status alerts, and streamlined onboarding.',
    overview:
      'Designed to illustrate our mobile UI/UX and cross-platform engineering capabilities, this sample app demonstrates smooth mobile navigation, push-notification readiness, and synchronized user/provider workflows across iOS and Android.',
    scope: [
      'Streamlined onboarding and calendar-based slot selection',
      'Real-time status timeline and notification triggers',
      'Offline-resilient state caching for low-connectivity usage',
    ],
    capabilitiesDemonstrated: [
      'Cross-platform UI consistency for iOS & Android',
      'Thumb-friendly micro-interactions and accessible typography',
      'Secure token authentication and cloud backend sync',
    ],
    techStack: ['Flutter', 'Firebase', 'TypeScript', 'REST APIs', 'Figma'],
  },
  {
    slug: 'workflow-automation-suite-sample',
    title: 'Automated Inventory & Order Management System',
    isSample: true,
    sampleLabel: 'Sample Project',
    category: 'Enterprise Software',
    deviceType: 'hybrid',
    accentColor: '#FDE68A',
    shortDescription:
      'A sample cross-device business software solution connecting warehouse stock tracking on mobile with desktop administrative oversight.',
    overview:
      'This sample enterprise blueprint demonstrates how web dashboards and companion mobile views work together to replace manual spreadsheets. It highlights automated threshold alerts, barcode-ready item views, and structured approval workflows.',
    scope: [
      'Synchronized web administration console and mobile companion UI',
      'Automated low-stock alerts and supplier order drafting',
      'Containerized backend services with clean API documentation',
    ],
    capabilitiesDemonstrated: [
      'End-to-end custom software engineering',
      'Hybrid desktop + mobile responsive architecture',
      'Cloud-native deployment with Docker and automated CI/CD',
    ],
    techStack: ['Next.js', 'Python', 'React Native', 'MongoDB', 'Docker'],
  },
  {
    slug: 'fintech-brand-design-system-sample',
    title: 'Digital Commerce Brand & UI Design System',
    isSample: true,
    sampleLabel: 'Sample Project',
    category: 'UI/UX & Branding',
    deviceType: 'browser',
    accentColor: '#EAB308',
    shortDescription:
      'A sample brand identity, product catalog brochure, and reusable Figma UI component library engineered for rapid web delivery.',
    overview:
      'This sample showcases the intersection of graphic design, brochure storytelling, and developer-ready UI/UX systems. Every token—typography, spacing, color, and interactive state—maps directly from Figma into production Tailwind CSS.',
    scope: [
      'Geometric brand mark, color system, and typographic scale',
      'Interactive Figma component library with responsive breakpoints',
      'Matching digital product brochure and promotional media assets',
    ],
    capabilitiesDemonstrated: [
      'Unified brand identity across web, print, and social',
      'Design-to-code token alignment for zero visual drift',
      'WCAG-conscious contrast and interactive state clarity',
    ],
    techStack: ['Figma', 'React', 'Tailwind CSS', 'Framer Motion', 'SVG'],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectsData.find((p) => p.slug === slug);
}
