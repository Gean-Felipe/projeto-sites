import { HeroSection } from "@/components/sections/HeroSection";
import { AuthoritySection } from "@/components/sections/AuthoritySection";
import { AboutSection } from "@/components/sections/AboutSection";
import { PracticeAreasSection } from "@/components/sections/PracticeAreasSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { DifferentialsSection } from "@/components/sections/DifferentialsSection";
import { InstagramFeedSection } from "@/components/sections/InstagramFeedSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AuthoritySection />
      <AboutSection />
      <PracticeAreasSection />
      <HowItWorksSection />
      <DifferentialsSection />
      <InstagramFeedSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
