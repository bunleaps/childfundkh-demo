import { brandColors, whatWeDoEducationQuote } from "../../data/site";

export function EducationQuoteSection() {
  return (
    <section
      className="text-[#0B3D25]"
      style={{ backgroundColor: "#FDF0E3" }}
    >
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 py-10 sm:px-6 sm:py-12 md:grid-cols-[30%_1fr] md:items-center md:gap-12 lg:px-8 lg:py-14">
        <div className="flex flex-col items-start">
          <p
            aria-hidden="true"
            className="font-block-random-2 text-[9rem] leading-[0.72] tracking-normal sm:text-[12rem] md:text-[13.5rem]"
            style={{ color: brandColors.darkGreen }}
          >
            &quot;
          </p>
          <h2 className="font-block-random-2 text-4xl uppercase leading-none tracking-normal sm:text-5xl">
            {whatWeDoEducationQuote.label}
          </h2>
        </div>

        <p className="mx-auto max-w-2xl text-center text-xl leading-snug sm:text-2xl md:ml-auto md:mr-0 md:text-right lg:text-[1.75rem]">
          {whatWeDoEducationQuote.text}
        </p>
      </div>
    </section>
  );
}
