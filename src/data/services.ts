import type { AccordionItem } from '@/components/ui/Accordion';

export interface ServiceItem {
  slug: string;
  title: string;
  category: 'Engineering' | 'Design & Brand' | 'Growth & Strategy';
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
    slug: 'software-development',
    title: 'Software Development',
    category: 'Engineering',
    iconName: 'Code2',
    shortDescription:
      'Custom-engineered desktop, backend, and enterprise software tailored to automate workflows and support business growth.',
    fullDescription:
      'We build reliable, maintainable custom software systems designed around your exact operational requirements. From internal business tools and API platforms to data-intensive services, our engineering approach prioritizes clean architecture, security, and long-term scalability.',
    deliverables: [
      'System architecture & technical specification',
      'Modular, well-tested source codebase',
      'REST / GraphQL APIs & third-party integrations',
      'Deployment scripts, documentation & handover',
    ],
    techUsed: ['TypeScript', 'Node.js', 'Python', 'Java', '.NET', 'PostgreSQL', 'Docker'],
    process: [
      { step: 'Requirements & Architecture', detail: 'Map domain workflows, data models, and security boundaries.' },
      { step: 'Iterative Engineering', detail: 'Build in focused sprints with continuous integration and code reviews.' },
      { step: 'Quality Assurance', detail: 'Automated testing, edge-case validation, and performance profiling.' },
      { step: 'Release & Maintenance', detail: 'Smooth production rollout with ongoing support options.' },
    ],
    faqs: [
      {
        question: 'Do we retain ownership of the custom software codebase?',
        answer: 'Yes. Upon project completion and handover, full intellectual property and source repositories are transferred according to the project agreement.',
      },
      {
        question: 'Can you integrate with existing tools or databases?',
        answer: 'Yes. We design clean integration layers to connect new software with your existing databases, payment gateways, CRMs, or internal APIs.',
      },
    ],
  },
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
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    category: 'Design & Brand',
    iconName: 'PenTool',
    shortDescription:
      'Human-centered interface systems, wireframes, and interactive prototypes that make complex software effortless.',
    fullDescription:
      'Great software feels intuitive from the very first click. Our UI/UX design practice combines user research, clear information hierarchy, accessible contrast and typography, and reusable Figma design systems that developers can implement accurately.',
    deliverables: [
      'User journey maps & low-fidelity wireframes',
      'High-fidelity UI mockups for web & mobile',
      'Interactive Figma prototypes & component design system',
      'Accessibility & responsive layout guidelines',
    ],
    techUsed: ['Figma', 'Design Tokens', 'Prototyping', 'WCAG Accessibility'],
    process: [
      { step: 'User & Task Analysis', detail: 'Understand user goals, friction points, and mental models.' },
      { step: 'Wireframing', detail: 'Structure layouts and navigation paths before visual polish.' },
      { step: 'UI & Design System', detail: 'Craft typography, colors, icons, and reusable UI components.' },
      { step: 'Prototype & Handoff', detail: 'Validate flows interactively and deliver developer-ready specs.' },
    ],
    faqs: [
      {
        question: 'Can we hire you purely for UI/UX design before development?',
        answer: 'Yes. Many clients engage us first for discovery, wireframes, and a complete Figma design system before moving into engineering.',
      },
      {
        question: 'Do you design with accessibility in mind?',
        answer: 'Yes. We prioritize legible typography, sufficient color contrast, clear focus states, and logical keyboard/screen-reader hierarchy.',
      },
    ],
  },
  {
    slug: 'graphic-design',
    title: 'Graphic Design',
    category: 'Design & Brand',
    iconName: 'Palette',
    shortDescription:
      'Cohesive brand identities, logos, social creatives, and visual systems that make businesses recognizable.',
    fullDescription:
      'Consistent visual communication builds immediate credibility. We design crisp brand marks, color and typography guidelines, presentation decks, and digital campaign graphics tailored for modern tech and commercial brands.',
    deliverables: [
      'Logo variations & brand visual identity kit',
      'Social media & digital campaign graphic templates',
      'Pitch decks, icons & custom vector illustrations',
      'Print-ready and web-optimized export packages',
    ],
    techUsed: ['Figma', 'Vector Illustration', 'Brand Systems', 'SVG / Print PDF'],
    process: [
      { step: 'Brand Brief', detail: 'Define personality, audience, and visual positioning.' },
      { step: 'Concept Exploration', detail: 'Present distinct creative directions with rationale.' },
      { step: 'Refinement', detail: 'Polish geometry, typography, and color balance.' },
      { step: 'Asset Delivery', detail: 'Provide organized SVG, PNG, PDF, and source design files.' },
    ],
    faqs: [
      {
        question: 'What file formats are included with brand & graphic work?',
        answer: 'We deliver scalable vector formats (SVG, PDF, EPS where applicable) alongside web-ready PNGs and editable design templates.',
      },
      {
        question: 'Can you refresh an existing visual identity?',
        answer: 'Yes. We can modernize existing logos, typography, and color palettes while keeping brand recognition intact.',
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
  {
    slug: 'digital-editing-media-content',
    title: 'Digital Editing & Media Content',
    category: 'Design & Brand',
    iconName: 'Film',
    shortDescription:
      'Polished product demos, motion graphics, promotional reels, and visual media content for digital channels.',
    fullDescription:
      'Modern audiences expect dynamic visual storytelling. We produce crisp product explainer edits, UI motion walkthroughs, social video reels, and branded media assets designed to showcase your software and services clearly across web and social platforms.',
    deliverables: [
      'Product walkthrough & UI motion highlight videos',
      'Short-form social media reels (vertical & widescreen)',
      'Branded motion lower-thirds, intros & title cards',
      'Multi-aspect ratio exports optimized per platform',
    ],
    techUsed: ['Motion Graphics', 'UI Screen Capture', 'Video Editing', 'Audio Mastering'],
    process: [
      { step: 'Storyboard & Script', detail: 'Outline key visual moments and messaging beats.' },
      { step: 'Asset & Capture', detail: 'Gather product screens, animations, and voice/music tracks.' },
      { step: 'Editing & Motion', detail: 'Assemble pacing, transitions, captions, and brand graphics.' },
      { step: 'Multi-Format Export', detail: 'Render crisp MP4/WebM deliverables for web and social.' },
    ],
    faqs: [
      {
        question: 'Can you create product demo videos from our web or mobile app?',
        answer: 'Yes. We capture clean UI walkthroughs and enhance them with smooth zoom callouts, captions, and motion graphics.',
      },
      {
        question: 'Do you provide aspect ratios for both YouTube and Instagram/LinkedIn?',
        answer: 'Yes, deliverables can be formatted in 16:9 widescreen, 1:1 square, and 9:16 vertical variants.',
      },
    ],
  },
  {
    slug: 'advertising-digital-marketing',
    title: 'Advertising & Digital Marketing',
    category: 'Growth & Strategy',
    iconName: 'Megaphone',
    shortDescription:
      'Targeted digital campaigns, landing page funnels, SEO fundamentals, and creative assets built for measurable reach.',
    fullDescription:
      'Great products deserve visibility. We support startups and growing businesses with cohesive digital marketing execution—aligning campaign creative, high-clarity landing pages, search visibility foundations, and performance tracking setup.',
    deliverables: [
      'Campaign creative sets & ad copy variants',
      'Dedicated conversion-focused landing pages',
      'Technical SEO audit & analytics event tracking setup',
      'Monthly campaign structure & optimization recommendations',
    ],
    techUsed: ['Technical SEO', 'Analytics & Tagging', 'Landing Page Optimization', 'Ad Creatives'],
    process: [
      { step: 'Audience & Funnel Audit', detail: 'Align target personas with clear value propositions.' },
      { step: 'Creative & Landing Prep', detail: 'Build cohesive ad visuals and dedicated landing pages.' },
      { step: 'Tracking & Launch', detail: 'Configure conversion events and structured campaign rollout.' },
      { step: 'Review & Refine', detail: 'Evaluate engagement signals and iterate creatives.' },
    ],
    faqs: [
      {
        question: 'Do you connect marketing campaigns with custom landing pages?',
        answer: 'Yes. Combining custom-built landing pages with campaign creatives ensures consistent messaging and cleaner conversion tracking.',
      },
      {
        question: 'Is technical SEO included when building a website?',
        answer: 'Core on-page and technical SEO foundations are built into all our websites, with deeper ongoing content/campaign options available.',
      },
    ],
  },
  {
    slug: 'technology-solutions',
    title: 'Technology Solutions',
    category: 'Growth & Strategy',
    iconName: 'Cpu',
    shortDescription:
      'Cloud modernization, workflow automation, AI integration, and practical technical advisory for growing teams.',
    fullDescription:
      'Technology choices shape how fast a business can adapt. We help organizations modernize legacy workflows, migrate to reliable cloud infrastructure, connect disconnected systems via APIs, and adopt practical AI & automation tools safely.',
    deliverables: [
      'Technology stack & infrastructure assessment',
      'Cloud architecture, CI/CD pipelines & containerization',
      'Practical AI assistant & workflow automation integration',
      'Security hardening & maintainability roadmap',
    ],
    techUsed: ['AWS', 'Azure', 'Docker', 'Python', 'CI/CD', 'AI APIs', 'Cloud Security'],
    process: [
      { step: 'Systems Discovery', detail: 'Review current infrastructure, bottlenecks, and manual workflows.' },
      { step: 'Solution Blueprint', detail: 'Recommend pragmatic, cost-conscious tools and architecture.' },
      { step: 'Implementation & Automation', detail: 'Deploy cloud services, pipelines, and automated integrations.' },
      { step: 'Enablement & Handover', detail: 'Document runbooks and train your team on new workflows.' },
    ],
    faqs: [
      {
        question: 'Can you help integrate AI capabilities into existing software?',
        answer: 'Yes. We design practical AI features—such as document summarization, smart search, or support triage—with proper data privacy guardrails.',
      },
      {
        question: 'Do you work with AWS, Azure, or existing hosting providers?',
        answer: 'We work across major cloud providers including AWS, Azure, and managed container/PaaS platforms depending on your needs.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((s) => s.slug === slug);
}
