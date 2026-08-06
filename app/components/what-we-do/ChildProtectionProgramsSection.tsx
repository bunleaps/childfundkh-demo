import { brandColors, whatWeDoChildProtectionPrograms } from "../../data/site";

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

export function ChildProtectionProgramsSection() {
  return (
    <section
      className="px-5 py-10 sm:px-6 sm:py-12 lg:px-8"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-4 sm:gap-5">
        {whatWeDoChildProtectionPrograms.map((item) => {
          const styles = pillStyles[item.variant];

          return (
            <div
              className={[
                "flex min-h-14 items-center justify-center rounded-full px-6 py-3 text-center text-base font-medium leading-tight sm:min-h-[60px] sm:text-lg",
                "wide" in item && item.wide
                  ? "w-full"
                  : "w-full sm:w-auto sm:min-w-[230px] lg:min-w-[0]",
              ].join(" ")}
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
    </section>
  );
}
