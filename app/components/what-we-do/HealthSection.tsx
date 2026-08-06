import Image from "next/image";
import { brandColors, whatWeDoHealth } from "../../data/site";

export function HealthSection() {
  return (
    <section
      className="px-5 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16"
      style={{
        backgroundColor: brandColors.neonGreen,
        color: brandColors.darkGreen,
      }}
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.25fr] lg:items-center">
        <div className="text-center">
          <h2 className="font-block-random-2 text-4xl uppercase leading-none tracking-normal sm:text-5xl lg:text-6xl">
            {whatWeDoHealth.title}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-2xl leading-tight sm:text-3xl">
            {whatWeDoHealth.text}
          </p>

          <div className="mt-9 grid gap-5 sm:grid-cols-2">
            {whatWeDoHealth.cards.map((card) => (
              <article
                className="flex min-h-[210px] flex-col items-center justify-center gap-8 rounded-[28px] px-6 py-7 text-center text-white sm:min-h-[240px] sm:gap-10 sm:rounded-[34px]"
                key={card.title}
                style={{ backgroundColor: brandColors.darkGreen }}
              >
                <h3 className="font-childfund-sans max-w-[13rem] text-lg font-medium leading-snug sm:text-xl">
                  {card.title}
                </h3>
                <Image
                  alt={card.icon.alt}
                  className="h-20 w-20 object-contain sm:h-24 sm:w-24"
                  height={card.icon.height}
                  src={card.icon.src}
                  width={card.icon.width}
                />
              </article>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-[28px] sm:rounded-[34px]">
          <Image
            alt={whatWeDoHealth.image.alt}
            className="aspect-[1050/650] h-auto w-full object-cover"
            height={whatWeDoHealth.image.height}
            src={whatWeDoHealth.image.src}
            width={whatWeDoHealth.image.width}
          />
        </div>
      </div>
    </section>
  );
}
