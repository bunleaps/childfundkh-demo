import { ContactSection } from "./components/ContactSection";
import { HeroSection } from "./components/HeroSection";
import { MissionSection } from "./components/MissionSection";
import { OurStoriesSection } from "./components/OurStoriesSection";
import { QuoteSection } from "./components/QuoteSection";
import { SupportersSection } from "./components/SupportersSection";
import { ValuesSection } from "./components/ValuesSection";
import { VisionSection } from "./components/VisionSection";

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
