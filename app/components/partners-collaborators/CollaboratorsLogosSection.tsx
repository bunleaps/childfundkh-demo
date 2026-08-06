import Image from "next/image";
import { partnersCollaboratorsCollaborators } from "../../data/site";

export function CollaboratorsLogosSection() {
  return (
    <section className="bg-white px-5 py-12 sm:px-6 sm:py-14 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-8 sm:gap-x-12 sm:gap-y-10 lg:gap-x-14">
        {partnersCollaboratorsCollaborators.map((logo) => (
          <div
            className="flex h-20 w-[132px] items-center justify-center sm:h-24 sm:w-[170px] lg:h-28 lg:w-[190px]"
            key={logo.src}
          >
            <Image
              alt={logo.alt}
              className="h-auto max-h-full w-auto max-w-full object-contain"
              height={logo.height}
              src={logo.src}
              width={logo.width}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
