export interface ProductItem {
  slug: string;
  title: string;
  category: 'Web Apps' | 'Mobile Apps' | 'Software Products' | 'Digital Platforms';
  deviceType: 'browser' | 'phone' | 'hybrid';
  accentColor: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  keyFeatures: string[];
  idealFor: string[];
  techStack: string[];
  statusLabel: string;
}

export const productsData: ProductItem[] = [
  {
    slug: 'autumn-client-portal-core',
    title: 'AUTUMN Client Portal Core',
    category: 'Web Apps',
    deviceType: 'browser',
    accentColor: '#F5C451',
    tagline: 'Modular Customer & Service Management Web Application',
    shortDescription:
      'A customizable web portal foundation enabling businesses to share deliverables, invoices, tickets, and live project milestones with their clients.',
    fullDescription:
      'AUTUMN Client Portal Core is our modular web application blueprint built to eliminate scattered email threads. Organizations can deploy a branded portal with secure client logins, document sharing, request tracking, and real-time status updates.',
    keyFeatures: [
      'Role-based client and team access workspaces',
      'Structured request intake & milestone visibility',
      'Document vault with version tracking',
      'Responsive dark/light interface ready for custom branding',
    ],
    idealFor: ['Consulting teams', 'Service agencies', 'B2B vendors', 'Professional firms'],
    techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    statusLabel: 'Customizable Solution',
  },
  {
    slug: 'autumn-field-companion',
    title: 'AUTUMN Field & Booking Companion',
    category: 'Mobile Apps',
    deviceType: 'phone',
    accentColor: '#D99B26',
    tagline: 'Cross-Platform Mobile App for Field Teams & Bookings',
    shortDescription:
      'A streamlined iOS and Android mobile application template for appointment scheduling, check-ins, and instant customer updates.',
    fullDescription:
      'Designed for businesses with mobile teams or appointment-driven operations, AUTUMN Field & Booking Companion brings scheduling, status check-ins, digital forms, and instant notifications into a fast, intuitive mobile experience.',
    keyFeatures: [
      'Unified iOS & Android experience via Flutter / React Native',
      'Offline-ready task checklists & digital confirmation capture',
      'Real-time push alerts and schedule sync',
      'Clean API bridge to existing ERP or web dashboards',
    ],
    idealFor: ['Home & field services', 'Clinics & wellness', 'Logistics teams', 'Property managers'],
    techStack: ['Flutter', 'Firebase', 'TypeScript', 'REST APIs'],
    statusLabel: 'Customizable Solution',
  },
  {
    slug: 'autumn-workflow-automator',
    title: 'AUTUMN Workflow Automator',
    category: 'Software Products',
    deviceType: 'hybrid',
    accentColor: '#B47B14',
    tagline: 'Business Process & Integration Software Suite',
    shortDescription:
      'Tailored software modules that connect spreadsheets, CRMs, billing tools, and notifications into automated, auditable pipelines.',
    fullDescription:
      'Growing teams often lose hours transferring data manually across tools. AUTUMN Workflow Automator provides custom-configured connectors, scheduled jobs, and validation dashboards to automate repetitive back-office tasks reliably.',
    keyFeatures: [
      'Automated webhook & API synchronization between tools',
      'Error logging, retry queues, and clear audit summaries',
      'Optional AI-assisted document parsing & classification',
      'Containerized deployment for private cloud or VPS hosting',
    ],
    idealFor: ['Operations teams', 'Finance back-office', 'E-commerce ops', 'Growing startups'],
    techStack: ['Python', 'Node.js', 'Docker', 'PostgreSQL', 'AI APIs'],
    statusLabel: 'Modular Software',
  },
  {
    slug: 'autumn-digital-commerce-hub',
    title: 'AUTUMN Digital Commerce & Learning Hub',
    category: 'Digital Platforms',
    deviceType: 'browser',
    accentColor: '#FDE68A',
    tagline: 'Scalable Multi-Module Digital Platform Architecture',
    shortDescription:
      'An extensible digital platform framework for marketplaces, online booking ecosystems, and interactive learning or content portals.',
    fullDescription:
      'Whether launching a specialized marketplace, digital catalog, or member learning platform, AUTUMN Digital Commerce & Learning Hub offers a clean foundation with search, user accounts, media streaming/downloads, and payment-ready architecture.',
    keyFeatures: [
      'Fast catalog browsing, search, and faceted filtering',
      'Member profiles, saved items, and digital asset delivery',
      'Payment gateway & webhook integration architecture',
      'SEO-friendly server/static rendering for organic discovery',
    ],
    idealFor: ['EdTech initiatives', 'Specialized marketplaces', 'Media brands', 'Retail startups'],
    techStack: ['Next.js', 'TypeScript', 'PostgreSQL', 'AWS', 'Stripe-ready APIs'],
    statusLabel: 'Platform Architecture',
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return productsData.find((p) => p.slug === slug);
}
