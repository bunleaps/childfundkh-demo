import Image from "next/image";
import Link from "next/link";
import { brandColors, stories } from "../data/site";

export default function StoriesPage() {
  return (
    <main className="bg-white text-[#0B3D25]">
      <section
        className="px-5 py-16 text-center sm:px-6 lg:px-8"
        style={{ backgroundColor: brandColors.darkGreen }}
      >
        <h1
          className="font-block text-5xl leading-none tracking-normal sm:text-6xl"
          style={{ color: brandColors.neonGreen }}
        >
          Our Stories
        </h1>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-6 px-5 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8 lg:py-24">
        {stories.map((story) => (
          <article
            className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/10"
            key={story.slug}
          >
            <Image
              alt={story.image.alt}
              className="aspect-[665/435] w-full object-cover"
              height={story.image.height}
              src={story.image.src}
              width={story.image.width}
            />
            <div className="p-6">
              <h2 className="font-block text-2xl leading-none tracking-normal">
                {story.title}
              </h2>
              <p className="mt-4 text-sm leading-6 text-slate-700">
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
      </section>
    </main>
  );
}
