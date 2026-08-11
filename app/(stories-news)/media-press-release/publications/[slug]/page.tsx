import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { ContactSection } from "@/app/components/ContactSection";
import { brandColors, mediaPressReleasePublications } from "@/app/data/site";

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
            {topic.documents.map((document) => (
              <article className="text-center" key={document.title}>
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
                  style={{
                    backgroundColor: brandColors.lightGreen,
                    color: "white",
                  }}
                >
                  Read More
                </Link>
              </article>
            ))}
          </div>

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
