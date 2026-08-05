"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { brandColors, supporters } from "../../data/site";

const AUTOPLAY_DELAY = 4200;

export function SupportersSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStat = supporters.stats[activeIndex];

  const showPrevious = useCallback(() => {
    setActiveIndex((current) =>
      current === 0 ? supporters.stats.length - 1 : current - 1,
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((current) => (current + 1) % supporters.stats.length);
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    if (reducedMotion.matches) {
      return;
    }

    const intervalId = window.setInterval(showNext, AUTOPLAY_DELAY);
    return () => window.clearInterval(intervalId);
  }, [showNext]);

  return (
    <>
      <section className="relative overflow-hidden text-white">
        <Image
          alt={supporters.background.alt}
          className="object-cover"
          fill
          sizes="100vw"
          src={supporters.background.src}
        />
        <div
          className="absolute inset-0"
          style={{ backgroundColor: `${brandColors.lightGreen}cc` }}
        />
        <div className="absolute inset-0 bg-[#0B3D25]/25" />

        <div className="relative z-10 mx-auto flex min-h-[520px] w-full max-w-7xl flex-col justify-between px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div>
            <h2 className="font-block text-4xl leading-none tracking-normal sm:text-5xl">
              {supporters.title}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 sm:text-lg sm:leading-8">
              {supporters.intro}
            </p>
          </div>

          <div className="py-10">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:gap-8">
              <p
                className="font-block-random-2 text-[8rem] leading-[0.75] tracking-normal sm:text-[12rem] lg:text-[15rem]"
                style={{ color: brandColors.neonGreen }}
              >
                {activeStat.value}
              </p>
              <p
                className="font-block text-4xl leading-none tracking-normal sm:pb-5 sm:text-5xl lg:text-6xl"
                style={{ color: brandColors.neonGreen }}
              >
                {activeStat.label}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-5 md:flex-row md:items-center">
            <div className="flex gap-2">
              <button
                aria-label="Show previous supporter stat"
                className="flex size-9 items-center justify-center rounded-full bg-[#0B3D25]/80 text-white transition hover:bg-[#0B3D25]"
                onClick={showPrevious}
                type="button"
              >
                <FiChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                aria-label="Show next supporter stat"
                className="flex size-9 items-center justify-center rounded-full bg-[#0B3D25]/80 text-white transition hover:bg-[#0B3D25]"
                onClick={showNext}
                type="button"
              >
                <FiChevronRight className="size-5" aria-hidden="true" />
              </button>
            </div>

            <div
              aria-label="Supporter statistics"
              className="flex flex-wrap gap-x-8 gap-y-3 text-sm sm:text-base"
              role="tablist"
            >
              {supporters.stats.map((stat, index) => {
                const isActive = index === activeIndex;

                return (
                  <button
                    aria-selected={isActive}
                    className="text-left font-semibold transition hover:text-white"
                    key={stat.tabLabel}
                    onClick={() => setActiveIndex(index)}
                    role="tab"
                    style={{
                      color: isActive ? "white" : brandColors.darkGreen,
                    }}
                    type="button"
                  >
                    {stat.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-14 gap-y-10">
          {supporters.logos.map((logo) => (
            <div
              className="relative h-20 w-44 sm:h-24 sm:w-56 lg:h-28 lg:w-64"
              key={logo.src}
            >
              <Image
                alt={logo.alt}
                className="object-contain"
                fill
                sizes="(max-width: 640px) 176px, (max-width: 1024px) 224px, 256px"
                src={logo.src}
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
