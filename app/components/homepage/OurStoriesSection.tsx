import Image from "next/image";
import Link from "next/link";
import { brandColors, stories } from "../../data/site";

export function OurStoriesSection() {
  return (
    <section
      id="stories"
      className="overflow-hidden text-white"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
        <h2
          className="text-center font-block text-4xl leading-none tracking-normal sm:text-5xl"
          style={{ color: brandColors.neonGreen }}
        >
          Our Stories
        </h2>

        <div className="mt-10 flex w-full gap-3 overflow-x-auto pb-2 lg:overflow-visible">
          {stories.map((story) => (
            <article
              className="group relative h-[340px] min-w-[220px] flex-1 overflow-hidden rounded-2xl transition-all duration-500 ease-out hover:flex-[2.2] focus-within:flex-[2.2] sm:min-w-[240px] lg:min-w-0"
              key={story.slug}
            >
              <Image
                alt={story.image.alt}
                className="size-full object-cover"
                fill
                sizes="(min-width: 1024px) 22vw, 240px"
                src={story.image.src}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-95 group-focus-within:opacity-95" />

              <div className="absolute inset-x-0 bottom-0 translate-y-4 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <h3 className="font-block text-2xl leading-none tracking-normal">
                  {story.title}
                </h3>
                <p className="mt-4 line-clamp-3 text-sm leading-6 text-white/85">
                  {story.brief}
                </p>
                <Link
                  className="mt-5 inline-flex rounded-full px-5 py-2 text-sm font-semibold text-[#0B3D25]"
                  href={`/stories/${story.slug}`}
                  style={{ backgroundColor: brandColors.neonGreen }}
                >
                  Read Story
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
