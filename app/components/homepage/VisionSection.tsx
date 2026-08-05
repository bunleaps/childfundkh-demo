import { brandColors, vision } from "../../data/site";

export function VisionSection() {
  return (
    <section
      className="text-[#0B3D25]"
      style={{ backgroundColor: brandColors.neonGreen }}
    >
      <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-4xl">
          <h2 className="font-block text-4xl leading-none tracking-normal sm:text-5xl">
            {vision.title}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8">
            {vision.tagline}
          </p>
        </div>

        <div className="mt-10">
          <p
            className="font-block-random-2 text-5xl leading-none tracking-normal sm:text-7xl lg:text-8xl"
            style={{ color: brandColors.darkGreen }}
          >
            {vision.lines.map((line) => (
              <span className="block" key={line}>
                {line}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
