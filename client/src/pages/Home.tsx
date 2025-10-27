import { HeroSection } from '@/components/landing/HeroSection';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { DiseasePreviewCards } from '@/components/landing/DiseasePreviewCards';

export function Home() {
  return (
    <div className="space-y-16 pb-16">
      <HeroSection />
      <HowItWorks />
      <DiseasePreviewCards />
    </div>
  );
}