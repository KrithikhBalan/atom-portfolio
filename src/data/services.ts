import type { AccordionItem } from '@/components/ui/Accordion';

export interface ServiceItem {
  slug: string;
  title: string;
  category: 'Engineering' | 'Design & Brand';
  iconName:
    | 'Code2'
    | 'Globe'
    | 'Layers'
    | 'Smartphone'
    | 'Box'
    | 'PenTool'
    | 'Palette'
    | 'BookOpen'
    | 'Film'
    | 'Megaphone'
    | 'Cpu';
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  techUsed: string[];
  process: { step: string; detail: string }[];
  faqs: AccordionItem[];
}

export const servicesData: ServiceItem[] = [
  {
    slug: 'website-design-development',
    title: 'Website Design & Development',
    category: 'Engineering',
    iconName: 'Globe',
    shortDescription:
      'High-converting corporate websites, landing pages, and responsive web experiences built with speed and clarity.',
    fullDescription:
      'Your website is often the first touchpoint for customers and partners. We craft modern, responsive websites that pair sharp visual design with semantic HTML, fast page loads, accessibility compliance, and search-engine-friendly structure.',
    deliverables: [
      'Custom responsive UI across mobile, tablet & desktop',
      'SEO-ready metadata, semantic markup & performance optimization',
      'Interactive animations and clear conversion funnels',
      'CMS or structured content configuration for easy updates',
    ],
    techUsed: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Figma'],
    process: [
      { step: 'Information Architecture', detail: 'Define sitemap, page hierarchy, and messaging flow.' },
      { step: 'Visual Direction', detail: 'Create interactive wireframes and high-fidelity brand styling.' },
      { step: 'Responsive Build', detail: 'Develop clean, fast front-end code tested across viewports.' },
      { step: 'Launch & SEO Setup', detail: 'Configure analytics, meta tags, and production hosting.' },
    ],
    faqs: [
      {
        question: 'Will our website work smoothly on mobile phones and tablets?',
        answer: 'Every website we build follows a mobile-first responsive approach and is verified across common phone, tablet, and desktop breakpoints.',
      },
      {
        question: 'Can we update text and images ourselves after launch?',
        answer: 'Yes. We can structure data cleanly or connect a headless CMS so your team can update copy, blogs, and media without touching code.',
      },
    ],
  },
  {
    slug: 'web-application-development',
    title: 'Web Application Development',
    category: 'Engineering',
    iconName: 'Layers',
    shortDescription:
      'Interactive SaaS platforms, customer portals, and real-time browser applications built for reliability and speed.',
    fullDescription:
      'We engineer full-stack web applications that power modern business operations—from role-based dashboards and booking platforms to multi-tenant SaaS products. Every screen is designed for intuitive daily use backed by resilient APIs.',
    deliverables: [
      'Full-stack web application with authentication & role permissions',
      'Interactive dashboards, tables, and real-time state updates',
      'Database schema design and cloud deployment setup',
      'End-to-end documentation & monitoring setup',
    ],
    techUsed: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'MongoDB', 'AWS'],
    process: [
      { step: 'User Flows & Data Modeling', detail: 'Clarify user roles, permissions, and core workflows.' },
      { step: 'Interactive Prototyping', detail: 'Validate dashboard layouts and navigation early.' },
      { step: 'Full-Stack Implementation', detail: 'Develop frontend interfaces alongside secure backend APIs.' },
      { step: 'Testing & Cloud Rollout', detail: 'Deploy to cloud infrastructure with automated backups and monitoring.' },
    ],
    faqs: [
      {
        question: 'How do you handle authentication and user roles?',
        answer: 'We implement industry-standard token or session authentication with granular role-based access control tailored to your application.',
      },
      {
        question: 'Can a web application scale as our user base grows?',
        answer: 'Yes. We structure stateless APIs, indexed databases, and modular frontends so components can scale cleanly over time.',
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
      'Reach users wherever they are with thoughtfully designed mobile applications for iOS and Android. Using modern cross-platform frameworks, we deliver cohesive mobile experiences with shared business logic, crisp animations, and clean store deployment readiness.',
    deliverables: [
      'iOS & Android application builds from unified codebase',
      'Push notifications, secure local storage & API sync',
      'App Store & Google Play submission preparation',
      'Post-launch update & crash-monitoring support',
    ],
    techUsed: ['Flutter', 'React Native', 'TypeScript', 'Firebase', 'REST APIs', 'Figma'],
    process: [
      { step: 'Mobile UX Blueprint', detail: 'Design thumb-friendly navigation and platform-appropriate patterns.' },
      { step: 'Core App Engineering', detail: 'Build screens, state management, and offline-aware networking.' },
      { step: 'Device Testing', detail: 'Verify performance, battery usage, and layouts on real screen sizes.' },
      { step: 'Store Release Prep', detail: 'Prepare icons, store assets, and compliance checklists.' },
    ],
    faqs: [
      {
        question: 'Do you build for both iOS and Android?',
        answer: 'Yes. Using Flutter or React Native, we deliver native-feeling apps for both iOS and Android efficiently from a unified codebase.',
      },
      {
        question: 'Can the mobile app connect to our web dashboard?',
        answer: 'Absolutely. We build shared API backends so mobile apps and web portals stay synchronized in real time.',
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
      'Building a new software product requires balancing speed to market with solid engineering foundations. We partner with founders and innovation teams to scope MVPs, validate core features, iterate rapidly, and evolve prototypes into dependable products.',
    deliverables: [
      'MVP scope definition & feature prioritization roadmap',
      'Interactive clickable prototype for early feedback',
      'Production v1.0 web/mobile build with analytics',
      'Technical roadmap for post-launch iterations',
    ],
    techUsed: ['React', 'Next.js', 'Flutter', 'Node.js', 'Python', 'PostgreSQL', 'AWS'],
    process: [
      { step: 'Product Discovery', detail: 'Identify the core problem, target users, and essential MVP scope.' },
      { step: 'Rapid Prototyping', detail: 'Visualize the product journey before writing production code.' },
      { step: 'MVP Build', detail: 'Ship clean, focused features fast without accumulating technical debt.' },
      { step: 'Iterate & Evolve', detail: 'Refine features based on real user feedback and usage insights.' },
    ],
    faqs: [
      {
        question: 'How do you help startups avoid overbuilding an MVP?',
        answer: 'We work with you to separate must-have launch features from nice-to-have additions so you can validate your idea quickly and efficiently.',
      },
      {
        question: 'Can you continue supporting the product after v1 launches?',
        answer: 'Yes. We provide structured post-launch retainers and iterative feature sprints as your product grows.',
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
      'Whether shared in a boardroom or sent as an interactive PDF, a well-structured brochure communicates value effortlessly. We design multi-page company profiles, service catalogs, tri-folds, and digital brochures with balanced editorial typography.',
    deliverables: [
      'Multi-page print-ready PDF (CMYK with bleed & trim marks)',
      'Lightweight interactive digital PDF for email & web sharing',
      'Custom charts, diagrams & structured layout grids',
      'Editable source templates for future updates',
    ],
    techUsed: ['Editorial Grid Systems', 'Print CMYK Prep', 'Interactive PDF', 'Vector Graphics'],
    process: [
      { step: 'Content Structuring', detail: 'Organize copy and product specs into a clear reading flow.' },
      { step: 'Editorial Layout', detail: 'Design spread grids, visual callouts, and typographic hierarchy.' },
      { step: 'Review Cycles', detail: 'Refine visuals, spacing, and copy alignment.' },
      { step: 'Print & Digital Export', detail: 'Deliver press-ready and web-compressed editions.' },
    ],
    faqs: [
      {
        question: 'Do you prepare files for commercial printing?',
        answer: 'Yes. All print brochures are delivered with proper bleed margins, high-resolution assets, and CMYK color profiles.',
      },
      {
        question: 'Can you also create a web-friendly PDF version?',
        answer: 'Yes, every brochure project includes an optimized RGB digital version with clickable links for email or website downloads.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((s) => s.slug === slug);
}
