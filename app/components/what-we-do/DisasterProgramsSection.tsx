import Image from "next/image";
import {
  brandColors,
  whatWeDoDisasterPrograms,
} from "../../data/site";

const pillStyles = {
  green: {
    backgroundColor: brandColors.lightGreen,
    color: "white",
  },
  cream: {
    backgroundColor: "#FDF0E3",
    color: brandColors.darkGreen,
  },
} as const;

export function DisasterProgramsSection() {
  return (
    <section
      className="px-5 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.5fr_0.95fr] lg:items-center">
        <div className="overflow-hidden rounded-[28px] sm:rounded-[34px]">
          <Image
            alt={whatWeDoDisasterPrograms.image.alt}
            className="aspect-[1050/650] h-auto w-full object-cover"
            height={whatWeDoDisasterPrograms.image.height}
            src={whatWeDoDisasterPrograms.image.src}
            width={whatWeDoDisasterPrograms.image.width}
          />
        </div>

        <div className="flex flex-col gap-4 sm:gap-5">
          {whatWeDoDisasterPrograms.items.map((item) => {
            const styles = pillStyles[item.variant];

            return (
              <div
                className="flex min-h-16 items-center justify-center rounded-full px-6 py-4 text-center text-lg font-medium leading-tight sm:min-h-[72px] sm:text-xl"
                key={item.label}
                style={{
                  backgroundColor: styles.backgroundColor,
                  color: styles.color,
                }}
              >
                {item.label}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
