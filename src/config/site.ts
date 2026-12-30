export const siteConfig = {
  name: 'ATOM AI TECH',
  shortName: 'ATOM',
  tagline: 'Software Engineering & AI Solutions Company',
  description:
    'ATOM AI TECH designs, engineers, and delivers modern software, AI-enabled platforms, web applications, and mobile products built for lasting business growth.',
  url: 'https://atomaitech.com',
  copyright: '© 2026 ATOM AI TECH. All rights reserved.',
  contact: {
    email: 'contact@atomaitech.com',
    emailNote: 'To be updated with live inbox',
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
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Services', to: '/services' },
    { label: 'Industries', to: '/industries' },
    { label: 'Technology', to: '/technology' },
    { label: 'Insights', to: '/insights' },
    { label: 'Careers', to: '/careers' },
  ],
} as const;
