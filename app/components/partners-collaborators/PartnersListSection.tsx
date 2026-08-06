import Image from "next/image";
import { brandColors, partnersCollaboratorsPartners } from "../../data/site";

export function PartnersListSection() {
  return (
    <section
      className="px-5 py-14 sm:px-6 sm:py-16 lg:px-8"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div className="mx-auto grid w-full max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {partnersCollaboratorsPartners.map((partner) => (
          <article
            className="font-childfund-sans flex min-h-[360px] flex-col items-center rounded-[28px] bg-white px-6 py-8 text-center"
            key={partner.name}
            style={{ color: brandColors.darkGreen }}
          >
            <div className="flex h-32 w-full items-center justify-center">
              <Image
                alt={partner.logo.alt}
                className="h-auto max-h-28 w-auto max-w-[82%]"
                height={partner.logo.height}
                src={partner.logo.src}
                width={partner.logo.width}
              />
            </div>

            <h2 className="mt-6 text-base font-bold leading-tight">
              {partner.name}
            </h2>
            <p className="mt-auto pt-8 text-xs font-medium leading-tight">
              {partner.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
