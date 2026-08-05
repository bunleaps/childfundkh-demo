import Image from "next/image";
import { ContactSection } from "./components/ContactSection";
import { MissionSection } from "./components/MissionSection";
import { OurStoriesSection } from "./components/OurStoriesSection";
import { QuoteSection } from "./components/QuoteSection";
import { SupportersSection } from "./components/SupportersSection";
import { ValuesSection } from "./components/ValuesSection";
import { VisionSection } from "./components/VisionSection";
import { brandColors } from "./data/site";

export default function Home() {
  return (
    <>
      <section
        className="relative min-h-[410px] overflow-hidden text-white sm:min-h-[470px] lg:min-h-[520px]"
        style={{ backgroundColor: brandColors.darkGreen }}
      >
        <div className="absolute right-0 top-8 z-0 flex w-[82vw] max-w-[350px] justify-end sm:top-6 sm:max-w-[390px] md:max-w-[430px] lg:top-5 lg:max-w-[470px]">
          <Image
            alt="Smiling Cambodian child"
            className="h-auto w-full"
            height={554}
            priority
            src="/assets/homepage/hero.png"
            width={511}
          />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[410px] w-full max-w-7xl items-end px-5 pb-10 sm:min-h-[470px] sm:px-6 sm:pb-12 lg:min-h-[520px] lg:px-8 lg:pb-16">
          <h1 className="font-block-random-2 text-5xl leading-none tracking-normal sm:text-6xl md:text-7xl lg:text-8xl">
            <span className="block">CHILDFUND</span>
            <span
              className="mt-4 block"
              style={{ color: brandColors.neonGreen }}
            >
              CAMBODIA
            </span>
          </h1>
        </div>
      </section>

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
