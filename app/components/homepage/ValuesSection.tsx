import Image from "next/image";
import { brandColors, values } from "../../data/site";

export function ValuesSection() {
  return (
    <section
      className="text-[#0B3D25]"
      style={{ backgroundColor: brandColors.lightGreen }}
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
        <div>
          <h2 className="text-center font-block text-4xl leading-none tracking-normal text-white sm:text-5xl">
            {values.title}
          </h2>

          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
            {values.cards.map((value) => (
              <article
                className="flex min-h-36 flex-col items-center justify-center rounded-2xl px-4 py-5 text-center text-white"
                key={value.title}
                style={{ backgroundColor: brandColors.darkGreen }}
              >
                <h3 className="font-block text-lg leading-none tracking-normal">
                  {value.title}
                </h3>
                <Image
                  alt={value.alt}
                  className="mt-4 size-12 object-contain"
                  height={64}
                  src={value.icon}
                  width={64}
                />
              </article>
            ))}
          </div>
        </div>

        <div>
          <Image
            alt={values.image.alt}
            className="h-auto w-full rounded-2xl object-cover"
            height={values.image.height}
            src={values.image.src}
            width={values.image.width}
          />
        </div>
      </div>
    </section>
  );
}
