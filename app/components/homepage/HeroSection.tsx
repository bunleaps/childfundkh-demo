import Image from "next/image";
import { brandColors } from "../../data/site";

export function HeroSection() {
  return (
    <section
      className="relative min-h-[410px] overflow-hidden text-white sm:min-h-[470px] lg:min-h-[calc(100svh-70px)]"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div className="absolute right-0 top-8 z-0 flex w-[82vw] max-w-[350px] justify-end sm:top-6 sm:max-w-[390px] md:max-w-[430px] lg:top-auto lg:bottom-0 lg:w-[44vw] lg:max-w-[620px] xl:max-w-[680px] 2xl:max-w-[740px]">
        <Image
          alt="Smiling Cambodian child"
          className="h-auto w-full"
          height={554}
          priority
          src="/assets/homepage/hero.png"
          width={511}
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[410px] w-full max-w-[calc(100%-120px)] items-end px-5 pb-10 sm:min-h-[470px] sm:w-auto sm:px-6 sm:pb-12 lg:min-h-[calc(100svh-70px)] lg:px-8 lg:pb-[8vh]">
        <h1 className="font-block-random-2 text-5xl leading-none tracking-normal sm:text-6xl md:text-7xl lg:-ml-6 lg:text-[7.75rem] xl:-ml-10 xl:text-[8.75rem] 2xl:-ml-14 2xl:text-[9.75rem]">
          <span className="block">CHILDFUND</span>
          <span
            className="mt-4 block lg:mt-7"
            style={{ color: brandColors.neonGreen }}
          >
            CAMBODIA
          </span>
        </h1>
      </div>
    </section>
  );
}
