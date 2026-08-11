import Image from "next/image";
import { brandColors, opportunityPage } from "../../data/site";

export function OpportunityHeroSection() {
  return (
    <section className="relative isolate min-h-[430px] overflow-hidden px-5 text-white sm:px-6 lg:min-h-[520px] lg:px-8">
      <Image
        alt={opportunityPage.hero.image.alt}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        height={opportunityPage.hero.image.height}
        priority
        src={opportunityPage.hero.image.src}
        width={opportunityPage.hero.image.width}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/50 via-black/18 to-black/5" />

      <div className="mx-auto flex min-h-[430px] w-full max-w-7xl items-end pb-12 pt-24 lg:min-h-[520px] lg:pb-16">
        <h1 className="font-block text-5xl uppercase leading-none tracking-normal sm:text-6xl lg:text-7xl">
          <span className="block">{opportunityPage.hero.title.first}</span>
          <span
            className="mt-3 block"
            style={{ color: brandColors.neonGreen }}
          >
            {opportunityPage.hero.title.highlight}
          </span>
        </h1>
      </div>
    </section>
  );
}
