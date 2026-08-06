import Image from "next/image";
import { brandColors, whatWeDoSocialEmotional } from "../../data/site";

export function SocialEmotionalSection() {
  return (
    <section
      className="px-5 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16"
      style={{
        backgroundColor: brandColors.neonGreen,
        color: brandColors.darkGreen,
      }}
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_1.25fr] lg:items-center">
        <div className="mx-auto aspect-square w-full max-w-[520px] overflow-hidden rounded-[28px] sm:rounded-[34px] lg:mx-0">
          <Image
            alt={whatWeDoSocialEmotional.image.alt}
            className="h-full w-full object-cover"
            height={whatWeDoSocialEmotional.image.height}
            src={whatWeDoSocialEmotional.image.src}
            width={whatWeDoSocialEmotional.image.width}
          />
        </div>

        <div className="text-center">
          <h2 className="font-block-random-2 text-4xl uppercase leading-none tracking-normal sm:text-5xl lg:text-6xl">
            {whatWeDoSocialEmotional.title.map((line) => (
              <span className="block" key={line}>
                {line}
              </span>
            ))}
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-2xl leading-tight sm:text-3xl">
            {whatWeDoSocialEmotional.text}
          </p>

          <div className="mt-9 grid gap-3 sm:grid-cols-2 sm:gap-4">
            {whatWeDoSocialEmotional.programs.map((program, index) => (
              <div
                className={[
                  "flex min-h-14 items-center justify-center rounded-full px-6 py-3 text-center text-base font-medium leading-tight text-white sm:text-lg",
                  index === 2 ? "sm:col-span-2" : "",
                ].join(" ")}
                key={program}
                style={{ backgroundColor: brandColors.darkGreen }}
              >
                {program}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
