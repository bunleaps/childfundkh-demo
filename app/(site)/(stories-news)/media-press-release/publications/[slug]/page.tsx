import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { ContactSection } from "@/app/components/ContactSection";
import { brandColors, mediaPressReleasePublications } from "@/app/data/site";
import { client } from "@/sanity/lib/client";
import {
  PUBLICATION_TOPIC_QUERY,
  PUBLICATION_TOPIC_SLUGS_QUERY,
} from "@/sanity/lib/queries";

export const dynamic = "force-dynamic";

type PublicationImage = {
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
};

type SanityPublicationTopic = {
  title?: string;
  slug?: string;
  description?: string;
  coverImage?: PublicationImage;
  publications?: {
    _id?: string;
    title?: string;
    publishedAt?: string;
    coverImage?: PublicationImage;
    fileUrl?: string;
    externalUrl?: string;
  }[];
};

type PublicationDocument = {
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

type PublicationTopic = {
  title: string;
  description?: string;
  documents: PublicationDocument[];
};

function splitTopicTitle(title: string) {
  const words = title.split(" ");

  if (words.length === 1) {
    return { lead: "", highlight: title };
  }

  return {
    lead: words.slice(0, -1).join(" "),
    highlight: words.at(-1) ?? title,
  };
}

async function getSanityPublicationTopic(slug: string) {
  try {
    return await client
      .withConfig({ useCdn: false })
      .fetch<SanityPublicationTopic | null>(PUBLICATION_TOPIC_QUERY, { slug });
  } catch (error) {
    console.error("Failed to load Sanity publication topic", error);
    return null;
  }
}

function getFallbackTopic(slug: string): PublicationTopic | null {
  const topic = mediaPressReleasePublications.topics.find(
    (item) => item.slug === slug,
  );

  if (!topic) {
    return null;
  }

  return {
    title: topic.title,
    documents: topic.documents.map((document) => ({
      id: document.title,
      title: document.title,
      href: document.href,
      image: document.image,
    })),
  };
}

function normalizeImage(
  image: PublicationImage | undefined,
  fallback: PublicationDocument["image"] | undefined,
  alt: string,
) {
  if (image?.src) {
    return {
      src: image.src,
      alt: image.alt || alt,
      width: image.width || 275,
      height: image.height || 390,
    };
  }

  return fallback;
}

function normalizeSanityTopic(
  topic: SanityPublicationTopic | null,
  fallback: PublicationTopic | null,
): PublicationTopic | null {
  if (!topic?.title) {
    return fallback;
  }

  const topicTitle = topic.title;
  const fallbackCover = fallback?.documents[0]?.image;
  const topicCover = normalizeImage(topic.coverImage, fallbackCover, topicTitle);
  const publications = (topic.publications || [])
    .map((publication) => {
      const title = publication.title;
      const image = normalizeImage(publication.coverImage, topicCover, title || topicTitle);

      if (!title || !image) {
        return null;
      }

      return {
        id: publication._id || title,
        title,
        href: publication.externalUrl || publication.fileUrl || "#",
        image,
      };
    })
    .filter((publication): publication is PublicationDocument =>
      Boolean(publication),
    );

  return {
    title: topicTitle,
    description: topic.description,
    documents: publications,
  };
}

export async function generateStaticParams() {
  const fallbackSlugs = mediaPressReleasePublications.topics.map((topic) => ({
    slug: topic.slug,
  }));

  try {
    const sanitySlugs = await client
      .withConfig({ useCdn: false })
      .fetch<{ slug?: string }[]>(PUBLICATION_TOPIC_SLUGS_QUERY);

    return Array.from(
      new Set(
        [...sanitySlugs, ...fallbackSlugs]
          .map((item) => item.slug)
          .filter(Boolean),
      ),
    ).map((slug) => ({ slug }));
  } catch {
    return fallbackSlugs;
  }
}

export async function generateMetadata({
  params,
}: PageProps<"/media-press-release/publications/[slug]">) {
  const { slug } = await params;
  const fallback = getFallbackTopic(slug);
  const sanityTopic = await getSanityPublicationTopic(slug);
  const topic = normalizeSanityTopic(sanityTopic, fallback);

  return {
    title: topic
      ? `${topic.title} Publications | ChildFund Cambodia`
      : "Publications",
    description:
      topic?.description ||
      `Browse ${topic?.title || "publication"} documents from ChildFund Cambodia.`,
  };
}

export default async function PublicationTopicPage({
  params,
}: PageProps<"/media-press-release/publications/[slug]">) {
  const { slug } = await params;
  const fallback = getFallbackTopic(slug);
  const sanityTopic = await getSanityPublicationTopic(slug);
  const topic = normalizeSanityTopic(sanityTopic, fallback);

  if (!topic) {
    notFound();
  }

  const titleParts = splitTopicTitle(topic.title);

  return (
    <article style={{ backgroundColor: brandColors.darkGreen }}>
      <section className="relative min-h-[330px] overflow-hidden text-white sm:min-h-[380px] lg:min-h-[430px]">
        <div
          aria-hidden="true"
          className="absolute right-[-520px] top-[-520px] aspect-square w-[900px] rounded-full sm:right-[-560px] sm:top-[-650px] sm:w-[1120px] lg:right-[-640px] lg:top-[-800px] lg:w-[1420px]"
          style={{ backgroundColor: brandColors.lightGreen }}
        />

        <div className="relative z-10 mx-auto flex min-h-[330px] max-w-7xl items-end px-5 pb-10 sm:min-h-[380px] sm:px-6 sm:pb-12 lg:min-h-[430px] lg:px-8">
          <h1 className="font-block-random-2 text-5xl uppercase leading-none tracking-normal sm:text-6xl lg:text-7xl">
            {titleParts.lead ? (
              <span className="block">{titleParts.lead}</span>
            ) : null}
            <span
              className={titleParts.lead ? "mt-4 block" : "block"}
              style={{ color: brandColors.neonGreen }}
            >
              {titleParts.highlight}
            </span>
          </h1>
        </div>
      </section>

      <section className="px-5 py-10 text-white sm:px-6 lg:px-8 lg:py-14">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs text-white/65"
            >
              <Link className="transition hover:text-white" href="/media-press-release">
                Media Press Release
              </Link>
              <span>/</span>
              <Link className="transition hover:text-white" href="/media-press-release">
                Publication
              </Link>
              <span>/</span>
              <span className="font-semibold text-white">{topic.title}</span>
            </nav>

            <label className="flex flex-col gap-2 text-xs font-semibold text-white sm:items-start">
              Sort results by
              <select className="h-9 min-w-40 rounded-full border-0 bg-white px-4 text-sm font-medium text-[#0B3D25] outline-none">
                <option>Most Recent</option>
                <option>Oldest</option>
                <option>A-Z</option>
              </select>
            </label>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {topic.documents.map((document) => {
              const hasDocumentLink = document.href !== "#";

              return (
                <article className="text-center" key={document.id}>
                  <div className="mx-auto max-w-[170px] overflow-hidden rounded-sm shadow-[0_10px_22px_rgba(0,0,0,0.22)]">
                    <Image
                      alt={document.image.alt}
                      className="aspect-[275/390] h-auto w-full object-cover"
                      height={document.image.height}
                      src={document.image.src}
                      width={document.image.width}
                    />
                  </div>

                  <h2 className="mx-auto mt-5 max-w-[12rem] text-sm font-semibold leading-tight text-white">
                    {document.title}
                  </h2>

                  <Link
                    className="mt-4 inline-flex h-9 items-center justify-center rounded-full px-6 text-xs font-bold uppercase transition hover:brightness-95"
                    href={document.href}
                    rel={hasDocumentLink ? "noreferrer" : undefined}
                    style={{
                      backgroundColor: brandColors.lightGreen,
                      color: "white",
                    }}
                    target={hasDocumentLink ? "_blank" : undefined}
                  >
                    Read More
                  </Link>
                </article>
              );
            })}
          </div>

          {topic.documents.length === 0 ? (
            <p className="mt-12 text-center text-sm text-white/75">
              No publications have been added for this topic yet.
            </p>
          ) : null}

          <div className="mt-10 flex justify-center gap-3">
            <button
              aria-label="Show previous publications"
              className="grid size-7 place-items-center rounded-full text-lg"
              style={{
                backgroundColor: "rgba(255,255,255,0.55)",
                color: brandColors.darkGreen,
              }}
              type="button"
            >
              <FiChevronLeft aria-hidden="true" />
            </button>
            <button
              aria-label="Show next publications"
              className="grid size-7 place-items-center rounded-full bg-white text-lg"
              style={{ color: brandColors.darkGreen }}
              type="button"
            >
              <FiChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <div
        className="px-0 pb-8"
        style={{ backgroundColor: brandColors.darkGreen }}
      >
        <ContactSection backgroundColor={brandColors.darkGreen} />
      </div>
    </article>
  );
}
