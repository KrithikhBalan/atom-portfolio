export interface IndustryItem {
  id: string;
  name: string;
  sectorGroup: 'Commerce & Finance' | 'Public & Essential' | 'Operations & Innovation';
  iconName:
    | 'HeartPulse'
    | 'GraduationCap'
    | 'Landmark'
    | 'ShoppingBag'
    | 'Truck'
    | 'Building2'
    | 'Factory'
    | 'Hotel'
    | 'ShieldCheck'
    | 'Rocket';
  summary: string;
  solutions: string[];
}

export const industriesData: IndustryItem[] = [
  {
    id: 'healthcare',
    name: 'Healthcare',
    sectorGroup: 'Public & Essential',
    iconName: 'HeartPulse',
    summary: 'Patient scheduling portals, digital intake forms, and privacy-conscious wellness applications.',
    solutions: ['Appointment & clinic portals', 'Patient mobile companions', 'Structured medical content sites'],
  },
  {
    id: 'education',
    name: 'Education',
    sectorGroup: 'Public & Essential',
    iconName: 'GraduationCap',
    summary: 'Interactive learning platforms, institution websites, and student-faculty communication portals.',
    solutions: ['Learning & course portals', 'Admissions & inquiry funnels', 'Digital campus brochures'],
  },
  {
    id: 'finance-banking',
    name: 'Finance & Banking',
    sectorGroup: 'Commerce & Finance',
    iconName: 'Landmark',
    summary: 'High-trust web interfaces, financial reporting dashboards, and secure customer onboarding flows.',
    solutions: ['Client onboarding portals', 'Interactive analytics dashboards', 'Corporate identity & trust sites'],
  },
  {
    id: 'retail-ecommerce',
    name: 'Retail & E-commerce',
    sectorGroup: 'Commerce & Finance',
    iconName: 'ShoppingBag',
    summary: 'Fast storefronts, catalog systems, order management tools, and digital marketing creatives.',
    solutions: ['Custom web & mobile storefronts', 'Inventory sync automation', 'Campaign visuals & product reels'],
  },
  {
    id: 'logistics',
    name: 'Logistics',
    sectorGroup: 'Operations & Innovation',
    iconName: 'Truck',
    summary: 'Dispatch visibility dashboards, driver mobile tools, and shipment status tracking portals.',
    solutions: ['Fleet & dispatch dashboards', 'Mobile proof-of-delivery apps', 'Automated status notifications'],
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    sectorGroup: 'Commerce & Finance',
    iconName: 'Building2',
    summary: 'Property showcase websites, interactive listing search, lead capture funnels, and project brochures.',
    solutions: ['Property listing portals', 'Interactive project brochures', 'CRM-connected lead forms'],
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    sectorGroup: 'Operations & Innovation',
    iconName: 'Factory',
    summary: 'Internal production tracking software, B2B dealer portals, and digital product specification catalogs.',
    solutions: ['B2B distributor portals', 'Workflow & QA tracking tools', 'Technical product catalogs'],
  },
  {
    id: 'hospitality',
    name: 'Hospitality',
    sectorGroup: 'Commerce & Finance',
    iconName: 'Hotel',
    summary: 'Direct booking websites, guest experience apps, menu/brochure design, and promotional media.',
    solutions: ['Direct booking web experiences', 'Guest service mobile apps', 'Brand media & digital menus'],
  },
  {
    id: 'government',
    name: 'Government',
    sectorGroup: 'Public & Essential',
    iconName: 'ShieldCheck',
    summary: 'Accessible citizen service portals, public information websites, and document workflow digitization.',
    solutions: ['WCAG-accessible public portals', 'Digital service request workflows', 'Structured information architecture'],
  },
  {
    id: 'startups',
    name: 'Startups',
    sectorGroup: 'Operations & Innovation',
    iconName: 'Rocket',
    summary: 'Rapid MVP product engineering, investor-ready brand design, pitch decks, and launch websites.',
    solutions: ['MVP web & mobile builds', 'Complete startup brand kits', 'Launch landing pages & video'],
  },
];
