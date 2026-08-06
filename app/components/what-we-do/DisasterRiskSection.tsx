import { brandColors, whatWeDoDisasterRisk } from "../../data/site";

export function DisasterRiskSection() {
  return (
    <section
      className="px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      style={{
        backgroundColor: brandColors.neonGreen,
        color: brandColors.darkGreen,
      }}
    >
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.85fr_1fr] md:items-center">
        <p className="max-w-xl text-2xl leading-tight sm:text-3xl md:text-left">
          {whatWeDoDisasterRisk.text}
        </p>

        <h2 className="font-block-random-2 text-4xl uppercase leading-none tracking-normal sm:text-5xl md:text-right lg:text-6xl">
          {whatWeDoDisasterRisk.title.map((line) => (
            <span className="block" key={line}>
              {line}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
