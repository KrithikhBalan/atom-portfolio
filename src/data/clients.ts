export interface ClientLogoSlot {
  id: string;
  label: string;
  sublabel: string;
  accentFrom: string;
  accentTo: string;
  logoUrl?: string;
}

/**
 * Colorful showcase partner slots for the "Our Customers" marquee.
 * Replace `label` and add `logoUrl` (e.g. "/clients/partner-1.svg") as real clients onboard.
 */
export const clientLogoSlots: ClientLogoSlot[] = [
  {
    id: 'slot-1',
    label: 'Partner Slot 01',
    sublabel: 'SaaS & Cloud Brands',
    accentFrom: '#F5C451',
    accentTo: '#F97316',
  },
  {
    id: 'slot-2',
    label: 'Partner Slot 02',
    sublabel: 'FinTech & Banking',
    accentFrom: '#06B6D4',
    accentTo: '#3B82F6',
  },
  {
    id: 'slot-3',
    label: 'Partner Slot 03',
    sublabel: 'E-Commerce & Retail',
    accentFrom: '#10B981',
    accentTo: '#14B8A6',
  },
  {
    id: 'slot-4',
    label: 'Partner Slot 04',
    sublabel: 'Health & EdTech',
    accentFrom: '#8B5CF6',
    accentTo: '#EC4899',
  },
  {
    id: 'slot-5',
    label: 'Partner Slot 05',
    sublabel: 'Enterprise Platforms',
    accentFrom: '#FDE68A',
    accentTo: '#D99B26',
  },
  {
    id: 'slot-6',
    label: 'Partner Slot 06',
    sublabel: 'AI & Automation',
    accentFrom: '#38BDF8',
    accentTo: '#6366F1',
  },
];
