import Image from "next/image";
import { brandColors } from "../../data/site";

export function StoriesHeroSection() {
  return (
    <section
      className="relative isolate min-h-[430px] overflow-hidden px-5 sm:px-6 lg:min-h-[520px] lg:px-8"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div className="mx-auto flex min-h-[430px] w-full max-w-7xl items-end pb-12 pt-10 lg:min-h-[520px] lg:pb-16">
        <h1 className="font-block relative z-10 text-6xl uppercase leading-none tracking-normal text-white sm:text-7xl lg:text-8xl">
          <span className="block">Our</span>
          <span className="block" style={{ color: brandColors.neonGreen }}>
            Story
          </span>
        </h1>
      </div>

      <div className="pointer-events-none absolute bottom-0 right-0 z-0 hidden w-[48vw] max-w-[680px] md:block">
        <Image
          alt="Children using a tablet in class"
          className="h-auto w-full object-contain"
          height={606}
          priority
          src="/assets/stories/hero.png"
          width={635}
        />
      </div>
    </section>
  );
}
