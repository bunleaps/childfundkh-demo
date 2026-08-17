"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { brandColors, mediaPressReleasePublications } from "../../data/site";

export type PublicationTopicCard = {
  id: string;
  slug: string;
  title: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

const visibleCount = 3;

export function PublicationsCarousel({
  topics,
}: {
  topics: PublicationTopicCard[];
}) {
  const [startIndex, setStartIndex] = useState(0);

  const visibleTopics = useMemo(
    () =>
      Array.from(
        { length: Math.min(visibleCount, topics.length) },
        (_, index) => topics[(startIndex + index) % topics.length],
      ),
    [startIndex, topics],
  );

  function showPrevious() {
    setStartIndex((current) =>
      current === 0 ? topics.length - 1 : current - 1,
    );
  }

  function showNext() {
    setStartIndex((current) => (current + 1) % topics.length);
  }

  return (
    <section
      className="px-5 py-14 text-white sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
        <div>
          <h2 className="font-block text-4xl uppercase leading-none tracking-normal sm:text-5xl lg:text-6xl">
            {mediaPressReleasePublications.title}
          </h2>
          <p className="mt-8 max-w-md text-2xl leading-tight sm:text-3xl">
            {mediaPressReleasePublications.intro}
          </p>
        </div>

        <div>
          <div className="grid gap-6 sm:grid-cols-3">
            {visibleTopics.map((topic) => (
              <Link
                className="group block text-center focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4"
                href={`/media-press-release/publications/${topic.slug}`}
                key={topic.id}
                style={{ outlineColor: brandColors.neonGreen }}
              >
                <div className="mx-auto max-w-[190px] overflow-hidden rounded-[22px] shadow-[0_10px_20px_rgba(0,0,0,0.22)] transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_16px_28px_rgba(0,0,0,0.28)] sm:max-w-[180px] lg:max-w-[205px]">
                  <Image
                    alt={topic.image.alt}
                    className="aspect-[275/390] h-auto w-full object-cover transition duration-500 group-hover:scale-105"
                    height={topic.image.height}
                    src={topic.image.src}
                    width={topic.image.width}
                  />
                </div>
                <h3 className="mt-5 text-lg font-semibold leading-tight text-white">
                  {topic.title}
                </h3>
              </Link>
            ))}
          </div>

          {topics.length > visibleCount ? (
            <div className="mt-8 flex justify-center gap-3 sm:justify-end">
              <button
                aria-label="Show previous publication topics"
                className="grid size-10 place-items-center rounded-full text-2xl transition hover:scale-105"
                onClick={showPrevious}
                style={{
                  backgroundColor: "rgba(255,255,255,0.55)",
                  color: brandColors.darkGreen,
                }}
                type="button"
              >
                <FiChevronLeft aria-hidden="true" />
              </button>
              <button
                aria-label="Show next publication topics"
                className="grid size-10 place-items-center rounded-full bg-white text-2xl transition hover:scale-105"
                onClick={showNext}
                style={{ color: brandColors.darkGreen }}
                type="button"
              >
                <FiChevronRight aria-hidden="true" />
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
