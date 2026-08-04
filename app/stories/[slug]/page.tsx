import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { brandColors, stories } from "../../data/site";

export function generateStaticParams() {
  return stories.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({ params }: PageProps<"/stories/[slug]">) {
  const { slug } = await params;
  const story = stories.find((item) => item.slug === slug);

  return {
    title: story ? `${story.title} | ChildFund Cambodia` : "Story",
  };
}

export default async function StoryPage({ params }: PageProps<"/stories/[slug]">) {
  const { slug } = await params;
  const story = stories.find((item) => item.slug === slug);

  if (!story) {
    notFound();
  }

  return (
    <article className="bg-white text-[#0B3D25]">
      <section
        className="px-5 py-12 sm:px-6 lg:px-8"
        style={{ backgroundColor: brandColors.darkGreen }}
      >
        <div className="mx-auto w-full max-w-5xl text-center">
          <Link
            className="text-sm font-semibold text-white/75 transition hover:text-white"
            href="/stories"
          >
            Back to stories
          </Link>
          <h1
            className="mt-6 font-block text-5xl leading-none tracking-normal sm:text-6xl"
            style={{ color: brandColors.neonGreen }}
          >
            {story.title}
          </h1>
        </div>
      </section>

      <div className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Image
          alt={story.image.alt}
          className="aspect-[665/435] w-full rounded-2xl object-cover"
          height={story.image.height}
          priority
          src={story.image.src}
          width={story.image.width}
        />

        <div className="mx-auto mt-10 max-w-3xl">
          <p className="text-xl leading-8">{story.brief}</p>
          <div className="mt-8 grid gap-6 text-base leading-7 text-slate-700">
            {story.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
