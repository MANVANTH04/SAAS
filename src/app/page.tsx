import HeroSection from '@/components/landing/HeroSection';
import SocialProof from '@/components/landing/SocialProof';
import ProblemSolution from '@/components/landing/ProblemSolution';
import FeaturesGrid from '@/components/landing/FeaturesGrid';
import HowItWorks from '@/components/landing/HowItWorks';
import LiveDemo from '@/components/landing/LiveDemo';
import PricingTeaser from '@/components/landing/PricingTeaser';
import Testimonials from '@/components/landing/Testimonials';
import IntegrationsShowcase from '@/components/landing/IntegrationsShowcase';
import Stats from '@/components/landing/Stats';
import FaqPreview from '@/components/landing/FaqPreview';
import FinalCta from '@/components/landing/FinalCta';

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <SocialProof />
      <div className="flex flex-col gap-24 sm:gap-32 md:gap-40">
        <ProblemSolution />
        <FeaturesGrid />
        <HowItWorks />
        <LiveDemo />
        <Testimonials />
        <IntegrationsShowcase />
        <Stats />
        <PricingTeaser />
        <FaqPreview />
        <FinalCta />
      </div>
    </div>
  );
}
