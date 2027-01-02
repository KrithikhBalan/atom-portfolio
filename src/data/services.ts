import type { AccordionItem } from '@/components/ui/Accordion';

export interface ServiceItem {
  slug: string;
  title: string;
  category: 'Engineering' | 'Design & Brand';
  iconName: 'Globe' | 'Smartphone' | 'Box' | 'BookOpen';
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  techUsed: string[];
  process: { step: string; detail: string }[];
  faqs: AccordionItem[];
}

export const servicesData: ServiceItem[] = [
  {
    slug: 'web-and-web-app-development',
    title: 'Web & Web App Development',
    category: 'Engineering',
    iconName: 'Globe',
    shortDescription:
      'Responsive corporate websites, landing pages, SaaS platforms, dashboards, and full-stack web applications built for speed.',
    fullDescription:
      'We combine crisp website design with full-stack web application engineering—delivering fast marketing sites, customer portals, booking platforms, and role-based SaaS dashboards backed by reliable APIs and clean databases.',
    deliverables: [
      'Responsive UI across mobile, tablet & desktop',
      'Full-stack web apps with auth, roles & real-time dashboards',
      'SEO-ready markup, fast performance & cloud deployment',
      'Clean documentation & easy content handover',
    ],
    techUsed: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'AWS'],
    process: [
      { step: 'Scope & Architecture', detail: 'Plan pages, user flows, roles, and data structure.' },
      { step: 'UI & Prototyping', detail: 'Design clean layouts and interactive screen flows.' },
      { step: 'Full-Stack Build', detail: 'Develop fast frontends alongside secure backend APIs.' },
      { step: 'Launch & SEO Setup', detail: 'Deploy to cloud with analytics and responsive checks.' },
    ],
    faqs: [
      {
        question: 'Can you build both our company website and an admin dashboard?',
        answer: 'Yes. We design cohesive marketing sites alongside custom portals and admin dashboards sharing one clean design system.',
      },
      {
        question: 'Will it work smoothly on mobile phones?',
        answer: 'Every website and web app follows a mobile-first responsive approach tested across phone, tablet, and desktop breakpoints.',
      },
    ],
  },
  {
    slug: 'mobile-application-development',
    title: 'Mobile Application Development',
    category: 'Engineering',
    iconName: 'Smartphone',
    shortDescription:
      'Cross-platform iOS and Android applications engineered for smooth gestures, offline resilience, and native feel.',
    fullDescription:
      'Reach users everywhere with thoughtfully built mobile apps for iOS and Android. Using modern cross-platform frameworks, we ship cohesive experiences with shared business logic, clean animations, and store-ready builds.',
    deliverables: [
      'iOS & Android builds from one unified codebase',
      'Push notifications, secure storage & API sync',
      'App Store & Google Play release preparation',
      'Post-launch updates & crash monitoring',
    ],
    techUsed: ['Flutter', 'React Native', 'TypeScript', 'Firebase', 'REST APIs'],
    process: [
      { step: 'Mobile UX Plan', detail: 'Design thumb-friendly flows and native patterns.' },
      { step: 'App Engineering', detail: 'Build screens, state, and offline-ready networking.' },
      { step: 'Device Testing', detail: 'Verify speed and layout across real screen sizes.' },
      { step: 'Store Prep', detail: 'Prepare icons, listings, and submission checks.' },
    ],
    faqs: [
      {
        question: 'Do you build for both iOS and Android?',
        answer: 'Yes. Using Flutter or React Native, we deliver native-feeling apps for both platforms from one maintainable codebase.',
      },
    ],
  },
  {
    slug: 'product-development',
    title: 'Product Development',
    category: 'Engineering',
    iconName: 'Box',
    shortDescription:
      'End-to-end MVP and digital product engineering—turning early ideas into launch-ready software products.',
    fullDescription:
      'We partner with founders and teams to scope practical MVPs, validate core features early, and evolve prototypes into dependable v1.0 web and mobile products without unnecessary bloat.',
    deliverables: [
      'MVP scope & feature prioritization roadmap',
      'Interactive clickable prototype for validation',
      'Production v1.0 build with analytics setup',
      'Technical roadmap for future iterations',
    ],
    techUsed: ['React', 'Next.js', 'Flutter', 'Node.js', 'Python', 'PostgreSQL', 'AWS'],
    process: [
      { step: 'Discovery', detail: 'Define the core problem, users, and essential MVP.' },
      { step: 'Prototype', detail: 'Validate user flows before production coding.' },
      { step: 'MVP Build', detail: 'Ship clean, focused features without technical debt.' },
      { step: 'Iterate', detail: 'Refine features using real feedback and insights.' },
    ],
    faqs: [
      {
        question: 'Can you continue supporting the product after launch?',
        answer: 'Yes. We offer ongoing feature sprints and maintenance after v1.0 goes live.',
      },
    ],
  },
  {
    slug: 'brochure-design',
    title: 'Brochure Design',
    category: 'Design & Brand',
    iconName: 'BookOpen',
    shortDescription:
      'Executive company profiles, product catalogs, and print/digital brochures crafted for clear storytelling.',
    fullDescription:
      'We design sharp multi-page company profiles, service catalogs, tri-folds, and interactive digital PDFs with balanced typography ready for both commercial printing and digital sharing.',
    deliverables: [
      'Print-ready CMYK PDF with bleed & trim marks',
      'Lightweight interactive PDF for email & web',
      'Custom layout grids, charts & visual callouts',
      'Editable templates for future updates',
    ],
    techUsed: ['Editorial Grids', 'CMYK Print Prep', 'Interactive PDF', 'Vector Graphics'],
    process: [
      { step: 'Content Structure', detail: 'Organize copy and specs into a clear flow.' },
      { step: 'Editorial Layout', detail: 'Craft balanced spreads and visual hierarchy.' },
      { step: 'Review', detail: 'Refine spacing, visuals, and copy alignment.' },
      { step: 'Export', detail: 'Deliver press-ready and web-compressed editions.' },
    ],
    faqs: [
      {
        question: 'Do you include both print and digital versions?',
        answer: 'Yes, every brochure includes a CMYK print-ready file and a compressed RGB PDF for online sharing.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((s) => s.slug === slug);
}
