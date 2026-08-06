"use client";

import { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { brandColors, whatWeDoEducationWidget } from "../../data/site";

const variantStyles = {
  lightGreen: {
    backgroundColor: brandColors.lightGreen,
    color: "white",
    activeTitleColor: brandColors.neonGreen,
    activeTextColor: "white",
  },
  red: {
    backgroundColor: brandColors.brightRed,
    color: "white",
    activeTitleColor: brandColors.neonGreen,
    activeTextColor: "white",
  },
  neon: {
    backgroundColor: brandColors.neonGreen,
    color: brandColors.darkGreen,
    activeTitleColor: brandColors.darkGreen,
    activeTextColor: brandColors.darkGreen,
  },
} as const;

export function EducationWidgetSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  function showPrevious() {
    setActiveIndex((current) =>
      current === 0 ? whatWeDoEducationWidget.items.length - 1 : current - 1,
    );
  }

  function showNext() {
    setActiveIndex((current) =>
      current === whatWeDoEducationWidget.items.length - 1 ? 0 : current + 1,
    );
  }

  return (
    <section
      className="px-5 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-5 lg:flex-row lg:items-stretch">
        {whatWeDoEducationWidget.items.map((item, index) => {
          const isActive = index === activeIndex;
          const styles = variantStyles[item.variant];

          if (isActive) {
            return (
              <article
                className="relative min-h-[300px] overflow-hidden rounded-[24px] bg-cover bg-center transition-all duration-500 sm:min-h-[330px] lg:min-h-[272px] lg:flex-[1_1_0]"
                style={{
                  backgroundImage: `url(${whatWeDoEducationWidget.background.src})`,
                }}
                aria-label={`${item.number}. ${item.title}`}
                key={item.number}
              >
                <div
                  className="absolute inset-0"
                  style={{ backgroundColor: `${styles.backgroundColor}cc` }}
                />

                <div className="relative z-10 flex min-h-[300px] flex-col justify-between p-4 sm:min-h-[330px] sm:p-6 lg:min-h-[272px] lg:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className="flex size-10 items-center justify-center rounded-full bg-white text-lg font-semibold leading-none"
                      style={{ color: brandColors.darkGreen }}
                    >
                      {item.number}
                    </span>

                    <div className="flex gap-3">
                      <button
                        aria-label="Show previous education item"
                        className="grid size-11 place-items-center rounded-full bg-white text-2xl transition hover:scale-105"
                        onClick={showPrevious}
                        type="button"
                        style={{ color: styles.backgroundColor }}
                      >
                        <FiChevronLeft aria-hidden="true" />
                      </button>
                      <button
                        aria-label="Show next education item"
                        className="grid size-11 place-items-center rounded-full bg-white text-2xl transition hover:scale-105"
                        onClick={showNext}
                        type="button"
                        style={{ color: styles.backgroundColor }}
                      >
                        <FiChevronRight aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="max-w-xl">
                    <h2
                      className="text-3xl font-bold leading-tight sm:text-4xl"
                      style={{ color: styles.activeTitleColor }}
                    >
                      {item.title}
                    </h2>
                    <p
                      className="mt-4 max-w-lg text-lg font-medium leading-snug sm:text-xl"
                      style={{ color: styles.activeTextColor }}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          }

          return (
            <button
              aria-label={`Open ${item.title}`}
              className="flex min-h-16 items-center gap-3 rounded-full px-4 py-3 text-left transition-all duration-300 hover:-translate-y-1 lg:min-h-0 lg:w-[62px] lg:shrink-0 lg:flex-col lg:justify-start lg:px-0 lg:py-4"
              key={item.number}
              onClick={() => setActiveIndex(index)}
              style={{
                backgroundColor: styles.backgroundColor,
                color: styles.color,
              }}
              type="button"
            >
              <span
                className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-lg font-semibold leading-none"
                style={{ color: brandColors.darkGreen }}
              >
                {item.number}
              </span>
              <span className="text-base font-medium leading-tight lg:mt-2 lg:rotate-180 lg:[writing-mode:vertical-rl]">
                {item.title}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
