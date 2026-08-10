import Link from "next/link";
import { notFound } from "next/navigation";
import { brandColors, mediaPressReleasePublications } from "@/app/data/site";

export function generateStaticParams() {
  return mediaPressReleasePublications.topics.map((topic) => ({
    slug: topic.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/media-press-release/publications/[slug]">) {
  const { slug } = await params;
  const topic = mediaPressReleasePublications.topics.find(
    (item) => item.slug === slug,
  );

  return {
    title: topic
      ? `${topic.title} Publications | ChildFund Cambodia`
      : "Publications",
  };
}

export default async function PublicationTopicPage({
  params,
}: PageProps<"/media-press-release/publications/[slug]">) {
  const { slug } = await params;
  const topic = mediaPressReleasePublications.topics.find(
    (item) => item.slug === slug,
  );

  if (!topic) {
    notFound();
  }

  return (
    <section
      className="px-5 py-16 text-center text-white sm:px-6 lg:px-8 lg:py-24"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div className="mx-auto max-w-4xl">
        <Link
          className="text-sm font-semibold text-white/75 transition hover:text-white"
          href="/media-press-release"
        >
          Back to media press release
        </Link>
        <h1
          className="mt-8 font-block text-5xl uppercase leading-none tracking-normal sm:text-6xl lg:text-7xl"
          style={{ color: brandColors.neonGreen }}
        >
          {topic.title}
        </h1>
        <p className="mx-auto mt-8 max-w-2xl text-xl leading-8 text-white/85">
          Publication documents for this topic will be added here.
        </p>
      </div>
    </section>
  );
}
