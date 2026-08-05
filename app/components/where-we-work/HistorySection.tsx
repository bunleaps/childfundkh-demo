import Image from "next/image";
import { brandColors, whereWeWorkHistory } from "../../data/site";

export function HistorySection() {
  return (
    <section
      className="px-5 py-16 text-white sm:px-6 sm:py-20 lg:px-8"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div className="mx-auto w-full max-w-6xl">
        <h2
          className="text-center font-block text-3xl leading-none tracking-normal sm:text-4xl"
          style={{ color: brandColors.neonGreen }}
        >
          {whereWeWorkHistory.title}
        </h2>

        <div className="relative mt-14 space-y-12 lg:mt-20 lg:space-y-0">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-4 top-0 w-1 lg:left-1/2 lg:-translate-x-1/2"
            style={{ backgroundColor: brandColors.neonGreen }}
          />

          {whereWeWorkHistory.items.map((item, index) => {
            const imageOnLeft = index % 2 === 0;

            return (
              <article
                className="relative grid gap-6 pl-12 lg:grid-cols-[1fr_96px_1fr] lg:items-center lg:gap-0 lg:pl-0"
                key={item.year}
              >
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-2 size-9 rounded-full lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2"
                  style={{ backgroundColor: brandColors.neonGreen }}
                />

                <div
                  className={
                    imageOnLeft
                      ? "lg:col-start-1 lg:pr-12"
                      : "lg:col-start-3 lg:pl-12"
                  }
                >
                  <Image
                    alt={item.image.alt}
                    className="aspect-[650/382] w-full rounded-[18px] object-cover shadow-lg shadow-black/20"
                    height={item.image.height}
                    src={item.image.src}
                    width={item.image.width}
                  />
                </div>

                <div
                  className={
                    imageOnLeft
                      ? "lg:col-start-3 lg:pl-12 lg:text-left"
                      : "lg:col-start-1 lg:row-start-1 lg:pr-12 lg:text-right"
                  }
                >
                  <p className="font-block-random-2 text-5xl leading-none tracking-normal sm:text-6xl">
                    {item.year}
                  </p>
                  <p
                    className={
                      imageOnLeft
                        ? "font-childfund-sans mt-3 max-w-md text-base font-semibold leading-snug"
                        : "font-childfund-sans mt-3 max-w-md text-base font-semibold leading-snug lg:ml-auto"
                    }
                  >
                    {item.text}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
