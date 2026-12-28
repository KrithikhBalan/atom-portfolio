import { SEO } from '@/components/ui/SEO';
import { CTABanner } from '@/components/ui/CTABanner';
import { HeroSection } from '@/components/sections/HeroSection';
import { IntroSection } from '@/components/sections/IntroSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { ProductsSection } from '@/components/sections/ProductsSection';
import { TechnologySection } from '@/components/sections/TechnologySection';
import { IndustriesSection } from '@/components/sections/IndustriesSection';
import { WhyChooseUsSection } from '@/components/sections/WhyChooseUsSection';
import { CustomersSection } from '@/components/sections/CustomersSection';
import { InsightsSection } from '@/components/sections/InsightsSection';
import { JoinTeamSection } from '@/components/sections/JoinTeamSection';

export function HomePage() {
  return (
    <>
      <SEO
        path="/"
        description="AUTUMN AI TECH designs, engineers, and delivers modern software, AI-enabled platforms, web applications, and mobile products built for lasting business growth."
      />
      <HeroSection />
      <IntroSection />
      <ServicesSection />
      <ProjectsSection />
      <ProductsSection />
      <TechnologySection />
      <IndustriesSection />
      <WhyChooseUsSection />
      <CustomersSection />
      <InsightsSection />
      <JoinTeamSection />
      <CTABanner
        eyebrow="START YOUR PROJECT"
        title="Let's build something"
        highlight="remarkable together"
        description="Have a software idea, website refresh, or AI initiative on your roadmap? Share your goals with AUTUMN AI TECH and let's plan the right solution."
        primaryLabel="Schedule a Consultation"
        primaryTo="/contact"
        secondaryLabel="Explore Services"
        secondaryTo="/services"
      />
    </>
  );
}
