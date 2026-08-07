import { brandColors, mediaPressReleaseHero } from "../../data/site";

export function MediaPressReleaseHero() {
  return (
    <section
      className="relative min-h-[560px] overflow-hidden text-white lg:min-h-[calc(100svh-70px)]"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 z-0 h-[52%] w-[82vw] sm:h-[58%] lg:h-[80%] lg:w-[42vw] xl:w-[43vw]"
        style={{
          backgroundColor: brandColors.lightGreen,
          borderTopLeftRadius: "999px",
          borderBottomLeftRadius: "24px",
          borderTopRightRadius: "18px",
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-[560px] w-full max-w-7xl items-end px-5 pb-10 pt-32 sm:px-6 sm:pb-12 lg:min-h-[calc(100svh-70px)] lg:px-8 lg:pb-[9vh] lg:pt-0">
        <h1 className="font-block-random-2 text-6xl uppercase leading-none tracking-normal sm:text-7xl md:text-8xl lg:text-[7.5rem] xl:text-[8.5rem] 2xl:text-[9.5rem]">
          <span className="block">{mediaPressReleaseHero.title.first}</span>
          <span className="mt-5 block lg:mt-8">
            {mediaPressReleaseHero.title.second}
          </span>
          <span
            className="mt-5 block lg:mt-8"
            style={{ color: brandColors.neonGreen }}
          >
            {mediaPressReleaseHero.title.highlight}
          </span>
        </h1>
      </div>
    </section>
  );
}
