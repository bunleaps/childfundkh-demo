import Image from "next/image";
import { brandColors, theoryAndTeamThemes } from "../../data/site";

export function ProgramThemesSection() {
  return (
    <section
      className="px-5 py-16 text-white sm:px-6 sm:py-20 lg:px-8"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div className="mx-auto w-full max-w-7xl">
        <p className="font-childfund-sans mx-auto max-w-2xl text-center text-xl font-bold leading-tight sm:text-2xl">
          {theoryAndTeamThemes.intro}
        </p>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {theoryAndTeamThemes.cards.map((card) => {
            const isGreen = card.variant === "green";
            const mobileOrderClass =
              card.title === "Power"
                ? "order-4 lg:order-3"
                : card.title === "Protection"
                  ? "order-3 lg:order-4"
                  : "";

            return (
              <article
                className={`flex min-h-[260px] flex-col items-center rounded-[28px] px-6 py-8 text-center sm:min-h-[290px] lg:min-h-[310px] ${mobileOrderClass}`}
                key={card.title}
                style={{
                  backgroundColor: isGreen ? brandColors.lightGreen : "white",
                  color: isGreen ? "white" : brandColors.darkGreen,
                }}
              >
                <h2 className="font-childfund-sans text-xl font-bold leading-tight sm:text-2xl">
                  {card.title}
                </h2>

                <div className="mt-10 flex h-32 w-full items-center justify-center sm:mt-12 sm:h-36">
                  <Image
                    alt={card.icon.alt}
                    className="h-auto max-h-32 w-auto max-w-[78%] sm:max-h-36"
                    height={card.icon.height}
                    src={card.icon.src}
                    width={card.icon.width}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
