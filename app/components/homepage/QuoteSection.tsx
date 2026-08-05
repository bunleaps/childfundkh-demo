import { brandColors, quoteParagraphs } from "../../data/site";

export function QuoteSection() {
  return (
    <section
      className="text-[#0B3D25]"
      style={{ backgroundColor: "#FDF0E3" }}
    >
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 py-10 sm:px-6 sm:py-12 md:grid-cols-[30%_1fr] md:gap-12 lg:px-8 lg:py-14">
        <div>
          <p
            aria-hidden="true"
            className="font-block-random-2 text-[11rem] leading-[0.75] tracking-normal sm:text-[14rem] md:text-[16rem]"
            style={{ color: brandColors.darkGreen }}
          >
            &quot;
          </p>
        </div>

        <div className="grid content-center gap-4 text-sm leading-6 sm:text-base sm:leading-7">
          {quoteParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
