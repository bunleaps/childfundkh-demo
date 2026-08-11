import { brandColors, contactPage } from "../../data/site";

export function ContactHeroSection() {
  return (
    <section
      className="relative isolate min-h-[430px] overflow-hidden px-5 text-white sm:px-6 lg:min-h-[520px] lg:px-8"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div
        aria-hidden="true"
        className="absolute -bottom-8 -left-28 z-0 h-[360px] w-[520px] rounded-r-full sm:h-[430px] sm:w-[660px] lg:-left-48 lg:h-[620px] lg:w-[900px]"
        style={{ backgroundColor: brandColors.lightGreen }}
      />

      <div className="relative z-10 mx-auto flex min-h-[430px] w-full max-w-7xl items-end justify-end pb-12 pt-24 lg:min-h-[520px] lg:pb-16">
        <h1 className="font-block-random-2 text-right text-6xl uppercase leading-none tracking-normal sm:text-7xl md:text-8xl lg:text-[8.5rem]">
          <span className="block">{contactPage.hero.title[0]}</span>
          <span
            className="mt-5 block lg:mt-7"
            style={{ color: brandColors.neonGreen }}
          >
            {contactPage.hero.title[1]}
          </span>
        </h1>
      </div>
    </section>
  );
}
