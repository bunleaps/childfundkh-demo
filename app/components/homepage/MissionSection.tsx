import Image from "next/image";
import { brandColors, mission } from "../../data/site";

export function MissionSection() {
  return (
    <section
      className="text-white"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 py-16 sm:px-6 md:grid-cols-2 lg:px-8 lg:py-24">
        <div>
          <Image
            alt={mission.image.alt}
            className="h-auto w-full rounded-2xl object-cover"
            height={mission.image.height}
            src={mission.image.src}
            width={mission.image.width}
          />
        </div>

        <div className="flex justify-center text-center">
          <div className="max-w-xl">
            <h2
              className="font-block text-4xl leading-none tracking-normal sm:text-5xl"
              style={{ color: brandColors.neonGreen }}
            >
              {mission.title}
            </h2>
            <p className="mt-6 text-base leading-7 sm:text-lg sm:leading-8">
              {mission.text}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
