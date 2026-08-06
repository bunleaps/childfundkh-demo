import { brandColors, partnersCollaboratorsHero } from "../../data/site";

export function PartnersCollaboratorsHero() {
  return (
    <section
      className="relative min-h-[560px] overflow-hidden text-white lg:min-h-[calc(100svh-70px)]"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[-132vw] z-0 aspect-square w-[164vw] -translate-x-1/2 rounded-full sm:top-[-126vw] sm:w-[154vw] lg:top-[-120vw] lg:w-[144vw]"
        style={{ backgroundColor: brandColors.lightGreen }}
      />

      <div className="relative z-10 mx-auto flex min-h-[560px] w-full max-w-7xl items-end px-5 pb-10 pt-44 sm:px-6 sm:pb-12 lg:min-h-[calc(100svh-70px)] lg:px-8 lg:pb-[8vh] lg:pt-0">
        <h1 className="font-block-random-2 text-4xl uppercase leading-none tracking-normal sm:text-6xl md:text-7xl lg:text-[7.25rem] xl:text-[8rem] 2xl:text-[8.75rem]">
          <span
            className="block"
            style={{ color: brandColors.neonGreen }}
          >
            {partnersCollaboratorsHero.title.highlight}
          </span>
          {partnersCollaboratorsHero.title.lines.map((line) => (
            <span className="mt-5 block lg:mt-7" key={line}>
              {line}
            </span>
          ))}
        </h1>
      </div>
    </section>
  );
}
