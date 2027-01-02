import { useEffect, useState } from 'react';
import { SEO } from '@/components/ui/SEO';
import { HeroSection } from '@/components/sections/HeroSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { VisionBannerSection } from '@/components/sections/VisionBannerSection';
import { IntroSection } from '@/components/sections/IntroSection';
import { IndustriesSection } from '@/components/sections/IndustriesSection';
import { JoinTeamSection } from '@/components/sections/JoinTeamSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { scrollToSection } from '@/lib/scroll';

interface HomePageProps {
  externalServiceSlug?: string | null;
  onClearExternalSlug?: () => void;
}

const routeToSectionMap: Record<string, string> = {
  '/about': 'about',
  '/services': 'services',
  '/industries': 'industries',
  '/careers': 'careers',
  '/contact': 'contact',
};

export function HomePage({ externalServiceSlug, onClearExternalSlug }: HomePageProps) {
  const [contactService, setContactService] = useState<string | undefined>(undefined);

  useEffect(() => {
    const hashTarget = window.location.hash.replace(/^#/, '');
    const pathTarget = routeToSectionMap[window.location.pathname];
    const target = hashTarget || pathTarget;
    if (!target) return;
    const timer = window.setTimeout(() => scrollToSection(target), 60);
    return () => window.clearTimeout(timer);
  }, []);

  const handleRequestService = (serviceTitle: string) => {
    setContactService(serviceTitle);
    scrollToSection('contact');
  };

  return (
    <>
      <SEO
        path="/"
        description="DOVA TECHNOLOGY designs and builds modern websites, web applications, mobile apps, digital products, and company brochures."
      />
      <HeroSection />
      <ServicesSection
        externalSelectedSlug={externalServiceSlug}
        onClearExternalSlug={onClearExternalSlug}
        onRequestService={handleRequestService}
      />
      <VisionBannerSection />
      <IntroSection />
      <IndustriesSection />
      <JoinTeamSection />
      <ContactSection selectedService={contactService} />
    </>
  );
}
