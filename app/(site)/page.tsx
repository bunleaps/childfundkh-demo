import { ContactSection } from "../components/ContactSection";
import { HeroSection } from "../components/homepage/HeroSection";
import { MissionSection } from "../components/homepage/MissionSection";
import { OurStoriesSection } from "../components/homepage/OurStoriesSection";
import { QuoteSection } from "../components/homepage/QuoteSection";
import { SupportersSection } from "../components/homepage/SupportersSection";
import { ValuesSection } from "../components/homepage/ValuesSection";
import { VisionSection } from "../components/homepage/VisionSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <QuoteSection />
      <VisionSection />
      <MissionSection />
      <ValuesSection />
      <OurStoriesSection />
      <SupportersSection />
      <ContactSection />
    </>
  );
}
