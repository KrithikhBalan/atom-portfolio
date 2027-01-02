export const siteConfig = {
  name: 'DOVA TECHNOLOGY',
  shortName: 'DOVA',
  tagline: 'Web, Mobile & Product Engineering',
  description:
    'DOVA TECHNOLOGY designs and builds fast, reliable websites, web applications, mobile apps, digital products, and company brochures.',
  url: 'https://dovatechnology.com',
  copyright: '© 2027 DOVA TECHNOLOGY. All rights reserved.',
  contact: {
    email: 'contact@dovatechnology.com',
    emailNote: 'Preview build — pending official inbox',
    phone: 'To be updated',
    address: 'Location details to be updated',
    hours: 'Monday – Friday, 9:00 AM – 6:00 PM',
  },
  formEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || '',
  socials: [
    { name: 'LinkedIn', href: 'https://www.linkedin.com', label: 'LinkedIn' },
    { name: 'Instagram', href: 'https://www.instagram.com', label: 'Instagram' },
    { name: 'Facebook', href: 'https://www.facebook.com', label: 'Facebook' },
    { name: 'X', href: 'https://x.com', label: 'X (Twitter)' },
    { name: 'GitHub', href: 'https://github.com', label: 'GitHub' },
    { name: 'YouTube', href: 'https://www.youtube.com', label: 'YouTube' },
  ],
  navLinks: [
    { label: 'Home', to: '#hero' },
    { label: 'Services', to: '#services' },
    { label: 'About Us', to: '#about' },
    { label: 'Industries', to: '#industries' },
    { label: 'Careers', to: '#careers' },
  ],
} as const;
