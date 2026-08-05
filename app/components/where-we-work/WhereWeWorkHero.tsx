import Image from "next/image";
import { brandColors, whereWeWorkHero } from "../../data/site";

export function WhereWeWorkHero() {
  return (
    <section
      className="relative min-h-[520px] overflow-hidden text-white lg:min-h-[calc(100svh-70px)]"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div className="absolute right-0 top-12 z-0 flex w-full justify-center px-5 sm:px-6 lg:right-[4vw] lg:top-[7vh] lg:w-[58vw] lg:px-0 xl:right-[6vw] xl:w-[56vw]">
        <Image
          alt={whereWeWorkHero.image.alt}
          className="h-auto w-full max-w-[520px] lg:max-w-[760px] xl:max-w-[820px]"
          height={whereWeWorkHero.image.height}
          priority
          src={whereWeWorkHero.image.src}
          width={whereWeWorkHero.image.width}
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[520px] w-full max-w-7xl items-end px-5 pb-10 pt-[360px] sm:px-6 sm:pb-12 sm:pt-[420px] lg:min-h-[calc(100svh-70px)] lg:px-8 lg:pb-[8vh] lg:pt-0">
        <h1 className="font-block-random-2 text-5xl leading-none tracking-normal sm:text-6xl md:text-7xl lg:text-[6.5rem] xl:text-[7.5rem] 2xl:text-[8.25rem]">
          <span className="block">{whereWeWorkHero.title.primary}</span>
          <span
            className="mt-4 block lg:mt-5"
            style={{ color: brandColors.neonGreen }}
          >
            {whereWeWorkHero.title.highlight}
          </span>
        </h1>
      </div>
    </section>
  );
}
