import { SEO } from '@/components/ui/SEO';
import { CTABanner } from '@/components/ui/CTABanner';
import { HeroSection } from '@/components/sections/HeroSection';
import { IntroSection } from '@/components/sections/IntroSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { IndustriesSection } from '@/components/sections/IndustriesSection';
import { JoinTeamSection } from '@/components/sections/JoinTeamSection';

export function HomePage() {
  return (
    <>
      <SEO
        path="/"
        description="ATOM AI TECH designs, engineers, and delivers modern websites, web applications, mobile apps, digital products, and company brochures built for lasting business growth."
      />
      <HeroSection />
      <IntroSection />
      <ServicesSection />
      <IndustriesSection />
      <JoinTeamSection />
      <CTABanner
        eyebrow="START YOUR PROJECT"
        title="Let's build something"
        highlight="remarkable together"
        description="Have a website, web app, mobile app, or product idea on your roadmap? Share your goals with ATOM AI TECH and let's plan the right solution."
        primaryLabel="Schedule a Consultation"
        primaryTo="/contact"
        secondaryLabel="Explore Services"
        secondaryTo="/services"
      />
    </>
  );
}
