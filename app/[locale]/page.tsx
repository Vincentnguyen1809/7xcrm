import Hero from '@/components/Hero';
import ProblemSolution from '@/components/ProblemSolution';
import FeatureGrid from '@/components/FeatureGrid';
import Outcomes from '@/components/Outcomes';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import LogoCloud from '@/components/LogoCloud';
import Integrations from '@/components/Integrations';
import Security from '@/components/Security';
import CTAStrip from '@/components/CTAStrip';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <ProblemSolution />
      <FeatureGrid />
      <Outcomes />
      <TestimonialCarousel />
      <LogoCloud />
      <Integrations />
      <Security />
      <CTAStrip />
    </main>
  );
}
