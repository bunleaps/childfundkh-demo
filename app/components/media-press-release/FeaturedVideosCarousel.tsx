"use client";

import Image from "next/image";
import { useState } from "react";
import { FiChevronLeft, FiChevronRight, FiPlay } from "react-icons/fi";
import { brandColors } from "../../data/site";

export type FeaturedVideoCard = {
  id: string;
  title: string;
  href: string;
  description: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

export function FeaturedVideosCarousel({
  videos,
}: {
  videos: FeaturedVideoCard[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeVideo = videos[activeIndex];

  function showPrevious() {
    setActiveIndex((current) =>
      current === 0 ? videos.length - 1 : current - 1,
    );
  }

  function showNext() {
    setActiveIndex((current) =>
      current === videos.length - 1 ? 0 : current + 1,
    );
  }

  return (
    <section
      className="flex min-h-[720px] items-center px-4 py-14 sm:min-h-[680px] sm:px-5 sm:py-16 lg:min-h-[520px] lg:px-6 lg:py-20"
      style={{
        backgroundColor: brandColors.neonGreen,
        color: brandColors.darkGreen,
      }}
    >
      <div className="mx-auto grid max-w-[82rem] gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:items-center">
        <div className="flex min-h-[420px] flex-col justify-center sm:min-h-[390px] lg:min-h-[360px]">
          <h2 className="font-block min-h-[7.75rem] max-w-[46rem] text-3xl uppercase leading-tight tracking-normal sm:min-h-[9.5rem] sm:text-4xl lg:min-h-[11rem] lg:text-5xl">
            {activeVideo.title}
          </h2>

          <p className="mt-6 min-h-[10rem] max-w-[44rem] text-xl leading-snug sm:min-h-[11rem] sm:text-2xl lg:min-h-[8rem]">
            {activeVideo.description}
          </p>

          {videos.length > 1 ? (
            <div className="mt-10 flex gap-3">
              <button
                aria-label="Show previous video"
                className="grid size-11 place-items-center rounded-full text-3xl text-white transition hover:scale-105"
                onClick={showPrevious}
                style={{ backgroundColor: "black" }}
                type="button"
              >
                <FiChevronLeft aria-hidden="true" />
              </button>
              <button
                aria-label="Show next video"
                className="grid size-11 place-items-center rounded-full text-3xl text-white transition hover:scale-105"
                onClick={showNext}
                style={{ backgroundColor: "black" }}
                type="button"
              >
                <FiChevronRight aria-hidden="true" />
              </button>
            </div>
          ) : null}
        </div>

        <a
          aria-label={`Watch ${activeVideo.title}`}
          className="group relative mx-auto aspect-square w-full max-w-[420px] overflow-hidden rounded-[22px] shadow-[0_10px_20px_rgba(11,61,37,0.22)] transition hover:-translate-y-1 hover:shadow-[0_16px_26px_rgba(11,61,37,0.26)] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 lg:mx-0 lg:justify-self-end"
          href={activeVideo.href}
          rel="noopener noreferrer"
          target="_blank"
          style={{ outlineColor: brandColors.darkGreen }}
        >
          <Image
            alt={activeVideo.image.alt}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            height={activeVideo.image.height}
            priority={activeIndex === 0}
            src={activeVideo.image.src}
            width={activeVideo.image.width}
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full transition group-hover:scale-110 sm:size-16"
            style={{ backgroundColor: brandColors.darkGreen }}
          >
            <FiPlay
              className="ml-1 size-6 sm:size-7"
              style={{ color: brandColors.neonGreen }}
            />
          </div>
        </a>
      </div>
    </section>
  );
}
