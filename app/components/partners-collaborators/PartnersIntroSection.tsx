import Image from "next/image";
import { brandColors, partnersCollaboratorsIntro } from "../../data/site";

export function PartnersIntroSection() {
  return (
    <section className="relative overflow-hidden text-white">
      <Image
        alt={partnersCollaboratorsIntro.background.alt}
        className="object-cover"
        fill
        sizes="100vw"
        src={partnersCollaboratorsIntro.background.src}
      />
      <div
        className="absolute inset-0"
        style={{ backgroundColor: `${brandColors.lightGreen}d9` }}
      />

      <div className="relative z-10 mx-auto grid min-h-[340px] w-full max-w-7xl gap-10 px-5 py-16 sm:min-h-[380px] sm:px-6 md:grid-cols-[1fr_0.7fr] md:items-center lg:min-h-[420px] lg:px-8">
        <p className="font-childfund-sans max-w-xl text-xl font-semibold leading-tight sm:text-2xl">
          {partnersCollaboratorsIntro.text}
        </p>

        <div className="flex flex-col items-start md:items-center">
          <p
            aria-hidden="true"
            className="font-block-random-2 text-[9rem] leading-[0.68] tracking-normal sm:text-[12rem]"
          >
            &quot;
          </p>
          <h2 className="font-block text-3xl uppercase leading-none tracking-normal sm:text-4xl">
            {partnersCollaboratorsIntro.label}
          </h2>
        </div>
      </div>
    </section>
  );
}
