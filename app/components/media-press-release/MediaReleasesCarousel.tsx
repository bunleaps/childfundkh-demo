"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { brandColors, mediaPressReleaseMediaReleases } from "../../data/site";

export type MediaReleaseCard = {
  id: string;
  title: string;
  href: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

const visibleCount = 3;

export function MediaReleasesCarousel({
  releases,
}: {
  releases: MediaReleaseCard[];
}) {
  const [startIndex, setStartIndex] = useState(0);

  const visibleReleases = useMemo(
    () =>
      Array.from(
        { length: Math.min(visibleCount, releases.length) },
        (_, index) => releases[(startIndex + index) % releases.length],
      ),
    [releases, startIndex],
  );

  function showPrevious() {
    setStartIndex((current) =>
      current === 0 ? releases.length - 1 : current - 1,
    );
  }

  function showNext() {
    setStartIndex((current) => (current + 1) % releases.length);
  }

  return (
    <section
      className="px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      style={{
        backgroundColor: "#FDF0E3",
        color: brandColors.darkGreen,
      }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-block text-4xl uppercase leading-none tracking-normal sm:text-5xl">
            {mediaPressReleaseMediaReleases.title}
          </h2>
          <p className="mt-4 text-2xl leading-tight sm:text-3xl">
            {mediaPressReleaseMediaReleases.intro}
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {visibleReleases.map((release) => (
            <article className="text-center" key={release.id}>
              <div
                className="grid aspect-square place-items-center rounded-[34px] px-8 py-9 shadow-[0_10px_22px_rgba(11,61,37,0.08)] sm:px-10 lg:px-8 xl:px-12"
                style={{ backgroundColor: brandColors.darkGreen }}
              >
                <Image
                  alt={release.image.alt}
                  className="h-auto max-h-[78%] w-auto max-w-[78%] object-contain drop-shadow-[0_7px_7px_rgba(0,0,0,0.18)]"
                  height={release.image.height}
                  src={release.image.src}
                  width={release.image.width}
                />
              </div>

              <h3 className="mx-auto mt-7 min-h-[3rem] max-w-xs text-xl font-bold leading-tight">
                {release.title}
              </h3>

              <a
                className="mt-5 inline-flex min-h-10 items-center justify-center rounded-full px-8 py-2.5 text-base font-extrabold uppercase text-white transition hover:-translate-y-0.5 hover:shadow-[0_10px_18px_rgba(255,83,104,0.24)] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4"
                href={release.href}
                rel="noopener noreferrer"
                target={release.href.startsWith("http") ? "_blank" : undefined}
                style={{
                  backgroundColor: brandColors.brightRed,
                  outlineColor: brandColors.darkGreen,
                }}
              >
                Read More
              </a>
            </article>
          ))}
        </div>

        {releases.length > visibleCount ? (
          <div className="mt-9 flex justify-center gap-3">
            <button
              aria-label="Show previous media releases"
              className="grid size-10 place-items-center rounded-full text-2xl text-white transition hover:scale-105"
              onClick={showPrevious}
              style={{ backgroundColor: brandColors.darkGreen }}
              type="button"
            >
              <FiChevronLeft aria-hidden="true" />
            </button>
            <button
              aria-label="Show next media releases"
              className="grid size-10 place-items-center rounded-full text-2xl transition hover:scale-105"
              onClick={showNext}
              style={{
                backgroundColor: "rgba(11,61,37,0.48)",
                color: "white",
              }}
              type="button"
            >
              <FiChevronRight aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
