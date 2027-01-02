import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { SEO } from '@/components/ui/SEO';
import { HeroSection } from '@/components/sections/HeroSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { VisionBannerSection } from '@/components/sections/VisionBannerSection';
import { IntroSection } from '@/components/sections/IntroSection';
import { IndustriesSection } from '@/components/sections/IndustriesSection';
import { JoinTeamSection } from '@/components/sections/JoinTeamSection';
import { FaqSection } from '@/components/sections/FaqSection';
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
  '/careers': 'internship',
  '/internship': 'internship',
  '/faq': 'faq',
  '/contact': 'contact',
};

export function HomePage({ externalServiceSlug, onClearExternalSlug }: HomePageProps) {
  const [contactService, setContactService] = useState<string | undefined>(undefined);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const targetFromHash = hash.replace(/^#/, '');
    const targetFromPath = routeToSectionMap[pathname];
    const target = targetFromHash || targetFromPath;
    if (target) {
      const timer = window.setTimeout(() => scrollToSection(target), 80);
      return () => window.clearTimeout(timer);
    }
  }, [pathname, hash]);

  const handleRequestService = (serviceTitle: string) => {
    setContactService(serviceTitle);
    scrollToSection('contact');
  };

  return (
    <>
      <SEO
        path="/"
        description="ATOM AI TECH designs, engineers, and delivers modern websites, web applications, mobile apps, digital products, and company brochures — plus our 6-month internship program."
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
      <FaqSection />
      <ContactSection selectedService={contactService} />
    </>
  );
}
