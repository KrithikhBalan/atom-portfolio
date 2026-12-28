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
        description="Smart Intelligent Solution is a software development and digital solutions startup designing, developing, and delivering modern software, web, and mobile solutions."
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
        highlight="intelligent together"
        description="Have a software idea, website refresh, or digital product on your roadmap? Tell us what you are building and let us craft the right solution."
        primaryLabel="Contact Us"
        primaryTo="/contact"
        secondaryLabel="Explore Services"
        secondaryTo="/services"
      />
    </>
  );
}
