import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FiCalendar, FiUser } from "react-icons/fi";
import { ContactSection } from "../ContactSection";
import { brandColors } from "../../data/site";

type StoryImage = {
  src?: string;
  alt?: string;
  caption?: string;
  width?: number;
  height?: number;
};

type PortableTextSpan = {
  _key?: string;
  text?: string;
  marks?: string[];
};

type PortableTextMarkDef = {
  _key?: string;
  _type?: string;
  href?: string;
};

type StoryBodyBlock = StoryImage & {
  _key?: string;
  _type?: string;
  style?: string;
  listItem?: string;
  children?: PortableTextSpan[];
  markDefs?: PortableTextMarkDef[];
  text?: string;
  attribution?: string;
  title?: string;
  url?: string;
};

export type SanityStoryDetail = {
  _id?: string;
  title?: string;
  slug?: string;
  excerpt?: string;
  publishedAt?: string;
  featuredImage?: StoryImage;
  author?: {
    name?: string;
  };
  body?: StoryBodyBlock[];
};

function formatDate(value?: string) {
  if (!value) {
    return "";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function getVideoEmbedUrl(url?: string) {
  if (!url) {
    return "";
  }

  try {
    const parsedUrl = new URL(url);

    if (parsedUrl.hostname.includes("youtube.com")) {
      const videoId = parsedUrl.searchParams.get("v");

      return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
    }

    if (parsedUrl.hostname.includes("youtu.be")) {
      const videoId = parsedUrl.pathname.replace("/", "");

      return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
    }
  } catch {
    return url;
  }

  return url;
}

function renderSpan(span: PortableTextSpan, markDefs: PortableTextMarkDef[] = []) {
  let content: ReactNode = span.text || "";

  span.marks?.forEach((mark) => {
    if (mark === "strong") {
      content = <strong key={`${span._key}-strong`}>{content}</strong>;
      return;
    }

    if (mark === "em") {
      content = <em key={`${span._key}-em`}>{content}</em>;
      return;
    }

    const markDef = markDefs.find((definition) => definition._key === mark);

    if (markDef?._type === "link" && markDef.href) {
      content = (
        <a
          className="font-semibold underline decoration-current/40 transition hover:decoration-current"
          href={markDef.href}
          key={`${span._key}-link`}
          rel="noopener noreferrer"
          target={markDef.href.startsWith("http") ? "_blank" : undefined}
        >
          {content}
        </a>
      );
    }
  });

  return <span key={span._key || span.text}>{content}</span>;
}

function StoryBody({ blocks }: { blocks?: StoryBodyBlock[] }) {
  if (!blocks?.length) {
    return null;
  }

  return (
    <div className="mt-8 grid gap-5 text-sm font-normal leading-7 text-neutral-900 sm:text-base sm:leading-8">
      {blocks.map((block) => {
        const key = block._key || `${block._type}-${block.text || block.title}`;

        if (block._type === "storyImage" && block.src) {
          return (
            <figure className="my-9 sm:my-12" key={key}>
              <Image
                alt={block.alt || ""}
                className="mx-auto aspect-[665/435] w-full max-w-[48rem] rounded-xl object-cover shadow-[0_18px_40px_rgba(11,61,37,0.22)]"
                height={block.height || 435}
                src={block.src}
                width={block.width || 665}
              />
              {block.caption ? (
                <figcaption className="mx-auto mt-3 max-w-[48rem] text-center text-[11px] font-semibold text-neutral-500">
                  {block.caption}
                </figcaption>
              ) : null}
            </figure>
          );
        }

        if (block._type === "pullQuote") {
          return (
            <figure className="my-8 grid items-center gap-5 sm:my-10 sm:grid-cols-[8rem_minmax(0,1fr)]" key={key}>
              <div
                aria-hidden="true"
                className="font-block-random-2 text-[8rem] leading-[0.72] text-[#0B3D25] sm:text-[10rem]"
              >
                “
              </div>
              <blockquote className="max-w-2xl text-sm font-normal leading-7 text-[#0B3D25] sm:text-base">
                <p>“{block.text}”</p>
                {block.attribution ? (
                  <figcaption className="mt-3 text-xs text-neutral-500">
                    {block.attribution}
                  </figcaption>
                ) : null}
              </blockquote>
            </figure>
          );
        }

        if (block._type === "videoEmbed") {
          const embedUrl = getVideoEmbedUrl(block.url);

          return embedUrl ? (
            <figure className="my-9 sm:my-12" key={key}>
              <iframe
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="mx-auto aspect-video w-full max-w-[48rem] rounded-xl border-0 shadow-[0_18px_40px_rgba(11,61,37,0.22)]"
                src={embedUrl}
                title={block.title || "Story video"}
              />
              {block.title ? (
                <figcaption className="mx-auto mt-3 max-w-[48rem] text-center text-[11px] font-semibold text-neutral-500">
                  {block.title}
                </figcaption>
              ) : null}
            </figure>
          ) : null;
        }

        if (block._type !== "block") {
          return null;
        }

        const children = block.children?.map((child) =>
          renderSpan(child, block.markDefs),
        );

        if (block.style === "h2") {
          return (
            <h2 className="pt-4 font-block text-3xl uppercase leading-none tracking-normal text-[#0B3D25]" key={key}>
              {children}
            </h2>
          );
        }

        if (block.style === "h3") {
          return (
            <h3 className="pt-2 text-xl font-extrabold leading-tight text-[#0B3D25]" key={key}>
              {children}
            </h3>
          );
        }

        if (block.style === "blockquote") {
          return (
            <blockquote className="border-l-4 border-[#009541]/30 pl-5 text-lg font-normal leading-8 text-[#0B3D25]" key={key}>
              {children}
            </blockquote>
          );
        }

        if (block.listItem) {
          return (
            <p className="pl-5" key={key}>
              <span aria-hidden="true" className="mr-2">
                {block.listItem === "number" ? "1." : "-"}
              </span>
              {children}
            </p>
          );
        }

        return <p key={key}>{children}</p>;
      })}
    </div>
  );
}

export function SanityStoryDetailArticle({ story }: { story: SanityStoryDetail }) {
  const title = story.title || "Story";
  const image = story.featuredImage;
  const publishedAt = formatDate(story.publishedAt);
  const sharePath = story.slug ? `/stories/${story.slug}` : "/stories";

  return (
    <>
      <article className="bg-white text-neutral-900">
        {image?.src ? (
          <section className="relative min-h-[440px] overflow-hidden sm:min-h-[560px] lg:min-h-[650px]">
            <Image
              alt={image.alt || title}
              className="absolute inset-0 h-full w-full object-cover"
              height={image.height || 435}
              priority
              src={image.src}
              width={image.width || 665}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/35" />
          </section>
        ) : null}

        <section
          className="px-5 py-8 sm:px-6 lg:px-8"
          style={{ backgroundColor: brandColors.darkGreen }}
        >
          <div className="mx-auto w-full max-w-5xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-white/70">
              <Link className="transition hover:text-white" href="/stories">
                Our Story
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-white">{title}</span>
            </div>
            <h1 className="mt-6 max-w-4xl font-block text-3xl uppercase leading-none tracking-normal text-[#CFFE18] sm:text-4xl lg:text-5xl">
              {title}
            </h1>
            <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold text-white/75">
              {publishedAt ? (
                <span className="inline-flex items-center gap-2">
                  <FiCalendar aria-hidden="true" className="size-4" />
                  {publishedAt}
                </span>
              ) : null}
              {story.author?.name ? (
                <span className="inline-flex items-center gap-2">
                  <FiUser aria-hidden="true" className="size-4" />
                  {story.author.name}
                </span>
              ) : null}
            </div>
          </div>
        </section>

        <section className="font-childfund-sans px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="mx-auto w-full max-w-4xl">
            {story.excerpt ? (
              <p className="border-l-4 border-[#009541]/25 pl-5 text-sm font-normal leading-7 text-[#0B3D25] sm:text-base sm:leading-8">
                {story.excerpt}
              </p>
            ) : null}

            <StoryBody blocks={story.body} />

            <div className="mt-12 text-center">
              <p className="text-xs font-extrabold text-neutral-500">Share on</p>
              <div className="mt-3 flex justify-center gap-3">
                {[
                  {
                    label: "Facebook",
                    icon: FaFacebookF,
                    href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(sharePath)}`,
                  },
                  {
                    label: "LinkedIn",
                    icon: FaLinkedinIn,
                    href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(sharePath)}`,
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      aria-label={item.label}
                      className="flex size-9 items-center justify-center rounded-full bg-[#0B3D25] text-white transition hover:-translate-y-0.5"
                      href={item.href}
                      key={item.label}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <Icon aria-hidden="true" className="size-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </article>

      <ContactSection backgroundColor="white" />
    </>
  );
}
