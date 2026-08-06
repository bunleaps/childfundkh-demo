import { brandColors, whatWeDoChildProtection } from "../../data/site";

export function ChildProtectionSection() {
  return (
    <section
      aria-label={whatWeDoChildProtection.background.alt}
      className="relative min-h-[430px] overflow-hidden bg-cover bg-top px-5 py-14 text-white sm:min-h-[500px] sm:px-6 sm:py-16 lg:min-h-[560px] lg:px-8 lg:py-20"
      style={{
        backgroundImage: `url(${whatWeDoChildProtection.background.src})`,
        backgroundPosition: "center top",
      }}
    >
      <div
        className="absolute inset-0"
        style={{ backgroundColor: `${brandColors.darkGreen}dd` }}
      />

      <div className="relative z-10 mx-auto grid min-h-[calc(430px-7rem)] max-w-7xl gap-10 sm:min-h-[calc(500px-8rem)] md:grid-cols-[1fr_0.9fr] lg:min-h-[calc(560px-10rem)]">
        <div className="self-end">
          <p
            aria-hidden="true"
            className="font-block-random-2 text-[9rem] leading-[0.72] tracking-normal sm:text-[12rem] md:text-[13.5rem]"
          >
            &quot;
          </p>
          <h2 className="font-block-random-2 mt-4 text-4xl uppercase leading-tight tracking-normal sm:text-5xl lg:text-6xl">
            {whatWeDoChildProtection.title.map((line) => (
              <span className="block" key={line}>
                {line}
              </span>
            ))}
          </h2>
        </div>

        <p className="max-w-xl place-self-end text-center text-2xl leading-tight sm:text-3xl md:text-right">
          {whatWeDoChildProtection.text}
        </p>
      </div>
    </section>
  );
}
