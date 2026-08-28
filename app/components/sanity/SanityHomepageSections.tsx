"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { MdEmail } from "react-icons/md";
import {
  brandColors,
  contact,
  mission,
  quoteParagraphs,
  stories,
  supporters,
  values,
  vision,
} from "../../data/site";
import { useSiteSettings } from "../SiteSettingsProvider";

const AUTOPLAY_DELAY = 4200;

type ImageValue = {
  src?: string;
  alt?: string;
  caption?: string;
  width?: number;
  height?: number;
};

type StoryValue = {
  _id?: string;
  slug?: string;
  title?: string;
  excerpt?: string;
  brief?: string;
  featuredImage?: ImageValue;
  image?: ImageValue;
};

type PortableTextSpan = {
  _key?: string;
  _type?: "span";
  text?: string;
  marks?: string[];
};

type PortableTextMarkDef = {
  _key?: string;
  _type?: string;
  href?: string;
};

type PortableTextBlock = {
  _key?: string;
  _type?: string;
  style?: string;
  listItem?: string;
  level?: number;
  children?: PortableTextSpan[];
  markDefs?: PortableTextMarkDef[];
  text?: string;
  attribution?: string;
  align?: string;
  url?: string;
  title?: string;
  src?: string;
  alt?: string;
  caption?: string;
  width?: number;
  height?: number;
  image?: ImageValue;
};

type SectionValue = {
  _key?: string;
  _type?: string;
  title?: string;
  titleLines?: string[];
  highlight?: string;
  backgroundColor?: string;
  tagline?: string;
  lines?: string[];
  paragraphs?: string[];
  intro?: string;
  text?: string;
  message?: string;
  body?: PortableTextBlock[];
  image?: ImageValue;
  background?: ImageValue;
  graphic?: ImageValue;
  items?: Array<{
    _key?: string;
    title?: string;
    description?: string;
    icon?: ImageValue;
    image?: ImageValue;
  }>;
  cards?: Array<{
    title?: string;
    icon?: string;
    alt?: string;
  }>;
  stories?: StoryValue[];
  stats?: Array<{
    _key?: string;
    value?: string;
    label?: string;
    tabLabel?: string;
  }>;
  logos?: ImageValue[];
  channels?: Array<{
    _key?: string;
    type?: "email" | "phone";
    label?: string;
    href?: string;
  }>;
};

type SanityHomepageSectionsProps = {
  sections?: SectionValue[] | null;
};

const contactIcons = {
  email: MdEmail,
  phone: FaPhoneAlt,
} as const;

const fallbackSections: SectionValue[] = [
  {
    _key: "fallback-hero",
    _type: "heroSection",
    titleLines: ["CHILDFUND", "CAMBODIA"],
    highlight: "CAMBODIA",
    image: {
      src: "/assets/homepage/hero.png",
      alt: "Smiling Cambodian child",
      width: 511,
      height: 554,
    },
  },
  {
    _key: "fallback-quote",
    _type: "homepageQuote",
    paragraphs: [...quoteParagraphs],
  },
  {
    _key: "fallback-vision",
    _type: "homepageVision",
    ...vision,
    lines: [...vision.lines],
  },
  {
    _key: "fallback-mission",
    _type: "homepageMission",
    ...mission,
  },
  {
    _key: "fallback-values",
    _type: "homepageValues",
    title: values.title,
    items: values.cards.map((item) => ({
      title: item.title,
      icon: {
        src: item.icon,
        alt: item.alt,
        width: 64,
        height: 64,
      },
    })),
    image: values.image,
  },
  {
    _key: "fallback-stories",
    _type: "homepageStories",
    title: "Our Stories",
    stories: stories.map((story) => ({
      slug: story.slug,
      title: story.title,
      brief: story.brief,
      image: story.image,
    })),
  },
  {
    _key: "fallback-supporters",
    _type: "homepageSupporters",
    ...supporters,
    stats: supporters.stats.map((stat) => ({...stat})),
    logos: supporters.logos.map((logo) => ({...logo})),
  },
  {
    _key: "fallback-contact",
    _type: "homepageContact",
    ...contact,
    channels: contact.channels.map((channel) => ({
      ...channel,
      type: channel.type as "email" | "phone",
    })),
  },
];

function imageSrc(image?: ImageValue) {
  return image?.src || "";
}

function imageAlt(image?: ImageValue) {
  return image?.alt || "";
}

function imageSize(image: ImageValue | undefined, fallback: number) {
  return {
    width: image?.width || fallback,
    height: image?.height || fallback,
  };
}

function renderTextWithBreaks(text: string, keyPrefix: string) {
  return text.split("\n").map((line, index, lines) => (
    <span key={`${keyPrefix}-${index}`}>
      {line}
      {index < lines.length - 1 ? <br /> : null}
    </span>
  ));
}

function renderSpan(
  span: PortableTextSpan,
  markDefs: PortableTextMarkDef[] = [],
) {
  let content: React.ReactNode = renderTextWithBreaks(
    span.text || "",
    span._key || span.text || "span",
  );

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
        >
          {content}
        </a>
      );
    }
  });

  return <span key={span._key || span.text}>{content}</span>;
}

function RichText({
  blocks,
  className,
}: {
  blocks?: PortableTextBlock[];
  className?: string;
}) {
  if (!blocks?.length) {
    return [];
  }

  return (
    <div className={className}>
      {blocks.map((block) => {
        const key = block._key || `${block._type}-${block.title || block.text}`;

        if (block._type === "storyImage") {
          const image = block.image || block;
          const src = imageSrc(image);

          if (!src) {
            return null;
          }

          return (
            <figure className="grid gap-3" key={key}>
              <Image
                alt={block.alt || imageAlt(image)}
                className="h-auto w-full rounded-2xl object-cover"
                height={imageSize(image, 720).height}
                src={src}
                width={imageSize(image, 1080).width}
              />
              {block.caption || image.caption ? (
                <figcaption className="text-sm opacity-75">
                  {block.caption || image.caption}
                </figcaption>
              ) : null}
            </figure>
          );
        }

        if (block._type === "pullQuote") {
          return (
            <blockquote
              className="border-l-4 border-current/30 pl-5 text-xl font-semibold leading-8"
              key={key}
            >
              {block.text}
              {block.attribution ? (
                <cite className="mt-3 block text-sm font-normal not-italic opacity-75">
                  {block.attribution}
                </cite>
              ) : null}
            </blockquote>
          );
        }

        if (block._type !== "block") {
          return null;
        }

        const children = block.children?.map((child) =>
          renderSpan(child, block.markDefs),
        );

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

        if (block.style === "h2") {
          return (
            <h2 className="font-block text-3xl leading-none tracking-normal" key={key}>
              {children}
            </h2>
          );
        }

        if (block.style === "h3") {
          return (
            <h3 className="font-block text-2xl leading-none tracking-normal" key={key}>
              {children}
            </h3>
          );
        }

        if (block.style === "blockquote") {
          return (
            <blockquote
              className="border-l-4 border-current/30 pl-5 text-xl font-semibold leading-8"
              key={key}
            >
              {children}
            </blockquote>
          );
        }

        return <p key={key}>{children}</p>;
      })}
    </div>
  );
}

function HeroBlock({ section }: { section: SectionValue }) {
  const heroImage = section.image || fallbackSections[0].image;
  const titleLines = section.titleLines?.length
    ? section.titleLines
    : ["CHILDFUND", "CAMBODIA"];

  return (
    <section
      className="relative min-h-[410px] overflow-hidden text-white sm:min-h-[470px] lg:min-h-[calc(100svh-70px)]"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      {imageSrc(heroImage) ? (
        <div className="absolute right-0 top-8 z-0 flex w-[82vw] max-w-[350px] justify-end sm:top-6 sm:max-w-[390px] md:max-w-[430px] lg:top-auto lg:bottom-0 lg:w-[44vw] lg:max-w-[620px] xl:max-w-[680px] 2xl:max-w-[740px]">
          <Image
            alt={imageAlt(heroImage)}
            className="h-auto w-full"
            height={imageSize(heroImage, 554).height}
            priority
            src={imageSrc(heroImage)}
            width={imageSize(heroImage, 511).width}
          />
        </div>
      ) : null}

      <div className="relative z-10 mx-auto flex min-h-[410px] w-full max-w-[calc(100%-120px)] items-end px-5 pb-10 sm:min-h-[470px] sm:w-auto sm:px-6 sm:pb-12 lg:min-h-[calc(100svh-70px)] lg:px-8 lg:pb-[8vh]">
        <h1 className="font-block-random-2 text-5xl leading-none tracking-normal sm:text-6xl md:text-7xl lg:-ml-6 lg:text-[7.75rem] xl:-ml-10 xl:text-[8.75rem] 2xl:-ml-14 2xl:text-[9.75rem]">
          {titleLines.map((line) => (
            <span
              className="mt-4 block first:mt-0 lg:mt-7"
              key={line}
              style={{
                color: line === section.highlight ? brandColors.neonGreen : "white",
              }}
            >
              {line}
            </span>
          ))}
        </h1>
      </div>
    </section>
  );
}

function QuoteBlock({ section }: { section: SectionValue }) {
  const paragraphs = section.paragraphs?.length
    ? section.paragraphs
    : [...quoteParagraphs];

  return (
    <section className="text-[#0B3D25]" style={{ backgroundColor: "#FDF0E3" }}>
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 py-10 sm:px-6 sm:py-12 md:grid-cols-[30%_1fr] md:gap-12 lg:px-8 lg:py-14">
        <div>
          <p
            aria-hidden="true"
            className="font-block-random-2 text-[11rem] leading-[0.75] tracking-normal sm:text-[14rem] md:text-[16rem]"
            style={{ color: brandColors.darkGreen }}
          >
            &quot;
          </p>
        </div>

        {section.body?.length ? (
          <RichText
            blocks={section.body}
            className="grid content-center gap-4 text-sm leading-6 sm:text-base sm:leading-7"
          />
        ) : (
          <div className="grid content-center gap-4 text-sm leading-6 sm:text-base sm:leading-7">
            {paragraphs.map((paragraph) => (
              <p className="whitespace-pre-line" key={paragraph}>
                {paragraph}
              </p>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function VisionBlock({ section }: { section: SectionValue }) {
  const lines = section.lines?.length ? section.lines : [...vision.lines];

  return (
    <section
      className="text-[#0B3D25]"
      style={{ backgroundColor: brandColors.neonGreen }}
    >
      <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-4xl">
          <h2 className="font-block text-4xl leading-none tracking-normal sm:text-5xl">
            {section.title || vision.title}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8">
            {section.tagline || vision.tagline}
          </p>
        </div>

        <div className="mt-10">
          <p
            className="font-block-random-2 text-5xl leading-none tracking-normal sm:text-7xl lg:text-8xl"
            style={{ color: brandColors.darkGreen }}
          >
            {lines.map((line) => (
              <span className="block" key={line}>
                {line}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}

function MissionBlock({ section }: { section: SectionValue }) {
  const missionImage = section.image || mission.image;

  return (
    <section className="text-white" style={{ backgroundColor: brandColors.darkGreen }}>
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 py-16 sm:px-6 md:grid-cols-2 lg:px-8 lg:py-24">
        {imageSrc(missionImage) ? (
          <div>
            <Image
              alt={imageAlt(missionImage)}
              className="h-auto w-full rounded-2xl object-cover"
              height={imageSize(missionImage, mission.image.height).height}
              src={imageSrc(missionImage)}
              width={imageSize(missionImage, mission.image.width).width}
            />
          </div>
        ) : null}

        <div className="flex justify-center text-center">
          <div className="max-w-xl">
            <h2
              className="font-block text-4xl leading-none tracking-normal sm:text-5xl"
              style={{ color: brandColors.neonGreen }}
            >
              {section.title || mission.title}
            </h2>
            <p className="mt-6 text-base leading-7 sm:text-lg sm:leading-8">
              {section.text || mission.text}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ValuesBlock({ section }: { section: SectionValue }) {
  const valueItems = section.items?.length
    ? section.items
    : fallbackSections[4].items || [];
  const featureImage = section.image || values.image;

  return (
    <section
      className="text-[#0B3D25]"
      style={{ backgroundColor: brandColors.lightGreen }}
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
        <div>
          <h2 className="text-center font-block text-4xl leading-none tracking-normal text-white sm:text-5xl">
            {section.title || values.title}
          </h2>

          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
            {valueItems.map((value) => {
              const icon = value.icon;

              return (
                <article
                  className="flex min-h-36 flex-col items-center justify-center rounded-2xl px-4 py-5 text-center text-white"
                  key={value._key || value.title}
                  style={{ backgroundColor: brandColors.darkGreen }}
                >
                  <h3 className="font-block text-lg leading-none tracking-normal">
                    {value.title}
                  </h3>
                  {imageSrc(icon) ? (
                    <Image
                      alt={imageAlt(icon)}
                      className="mt-4 size-12 object-contain"
                      height={64}
                      src={imageSrc(icon)}
                      width={64}
                    />
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>

        {imageSrc(featureImage) ? (
          <div>
            <Image
              alt={imageAlt(featureImage)}
              className="h-auto w-full rounded-2xl object-cover"
              height={imageSize(featureImage, values.image.height).height}
              src={imageSrc(featureImage)}
              width={imageSize(featureImage, values.image.width).width}
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}

function StoriesBlock({ section }: { section: SectionValue }) {
  const featuredStories = section.stories?.length
    ? section.stories
    : fallbackSections[5].stories || [];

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
          {section.title || "Our Stories"}
        </h2>

        <div className="mt-10 flex w-full gap-3 overflow-x-auto pb-2 lg:overflow-visible">
          {featuredStories.map((story) => {
            const storyImage = story.featuredImage || story.image;
            const slug = story.slug || "#";

            return (
              <article
                className="group relative h-[340px] min-w-[220px] flex-1 overflow-hidden rounded-2xl transition-all duration-500 ease-out hover:flex-[2.2] focus-within:flex-[2.2] sm:min-w-[240px] lg:min-w-0"
                key={story._id || slug}
              >
                {imageSrc(storyImage) ? (
                  <Image
                    alt={imageAlt(storyImage)}
                    className="size-full object-cover"
                    fill
                    sizes="(min-width: 1024px) 22vw, 240px"
                    src={imageSrc(storyImage)}
                  />
                ) : null}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-95 group-focus-within:opacity-95" />

                <div className="absolute inset-x-0 bottom-0 translate-y-4 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  <h3 className="font-block text-2xl leading-none tracking-normal">
                    {story.title}
                  </h3>
                  <p className="mt-4 line-clamp-3 text-sm leading-6 text-white/85">
                    {story.excerpt || story.brief}
                  </p>
                  <Link
                    className="mt-5 inline-flex rounded-full px-5 py-2 text-sm font-semibold text-[#0B3D25]"
                    href={slug === "#" ? "/stories" : `/stories/${slug}`}
                    style={{ backgroundColor: brandColors.neonGreen }}
                  >
                    Read Story
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SupportersBlock({ section }: { section: SectionValue }) {
  const stats = useMemo(
    () =>
      section.stats?.length
        ? section.stats
        : fallbackSections[6].stats || [],
    [section.stats],
  );
  const logos = section.logos?.length ? section.logos : supporters.logos;
  const background = section.background || supporters.background;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStat = stats[activeIndex] || stats[0];

  const showPrevious = useCallback(() => {
    setActiveIndex((current) =>
      current === 0 ? stats.length - 1 : current - 1,
    );
  }, [stats.length]);

  const showNext = useCallback(() => {
    setActiveIndex((current) => (current + 1) % stats.length);
  }, [stats.length]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reducedMotion.matches || stats.length < 2) {
      return;
    }

    const intervalId = window.setInterval(showNext, AUTOPLAY_DELAY);
    return () => window.clearInterval(intervalId);
  }, [showNext, stats.length]);

  return (
    <>
      <section className="relative overflow-hidden text-white">
        {imageSrc(background) ? (
          <Image
            alt={imageAlt(background)}
            className="object-cover"
            fill
            sizes="100vw"
            src={imageSrc(background)}
          />
        ) : null}
        <div
          className="absolute inset-0"
          style={{ backgroundColor: `${brandColors.lightGreen}cc` }}
        />
        <div className="absolute inset-0 bg-[#0B3D25]/25" />

        <div className="relative z-10 mx-auto flex min-h-[520px] w-full max-w-7xl flex-col justify-between px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div>
            <h2 className="font-block text-4xl leading-none tracking-normal sm:text-5xl">
              {section.title || supporters.title}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 sm:text-lg sm:leading-8">
              {section.intro || supporters.intro}
            </p>
          </div>

          {activeStat ? (
            <div className="py-10">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:gap-8">
                <p
                  className="font-block-random-2 text-[8rem] leading-[0.75] tracking-normal sm:text-[12rem] lg:text-[15rem]"
                  style={{ color: brandColors.neonGreen }}
                >
                  {activeStat.value}
                </p>
                <p
                  className="font-block text-4xl leading-none tracking-normal sm:pb-5 sm:text-5xl lg:text-6xl"
                  style={{ color: brandColors.neonGreen }}
                >
                  {activeStat.label}
                </p>
              </div>
            </div>
          ) : null}

          <div className="flex flex-col gap-5 md:flex-row md:items-center">
            <div className="flex gap-2">
              <button
                aria-label="Show previous supporter stat"
                className="flex size-9 items-center justify-center rounded-full bg-[#0B3D25]/80 text-white transition hover:bg-[#0B3D25]"
                disabled={stats.length < 2}
                onClick={showPrevious}
                type="button"
              >
                <FiChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                aria-label="Show next supporter stat"
                className="flex size-9 items-center justify-center rounded-full bg-[#0B3D25]/80 text-white transition hover:bg-[#0B3D25]"
                disabled={stats.length < 2}
                onClick={showNext}
                type="button"
              >
                <FiChevronRight className="size-5" aria-hidden="true" />
              </button>
            </div>

            <div
              aria-label="Supporter statistics"
              className="flex flex-wrap gap-x-8 gap-y-3 text-sm sm:text-base"
              role="tablist"
            >
              {stats.map((stat, index) => {
                const isActive = index === activeIndex;

                return (
                  <button
                    aria-selected={isActive}
                    className="text-left font-semibold transition hover:text-white"
                    key={stat._key || stat.tabLabel || stat.label}
                    onClick={() => setActiveIndex(index)}
                    role="tab"
                    style={{
                      color: isActive ? "white" : brandColors.darkGreen,
                    }}
                    type="button"
                  >
                    {stat.tabLabel || `${stat.value} ${stat.label}`}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-14 gap-y-10">
          {logos.map((logo) => (
            <div
              className="relative h-20 w-44 sm:h-24 sm:w-56 lg:h-28 lg:w-64"
              key={imageSrc(logo)}
            >
              {imageSrc(logo) ? (
                <Image
                  alt={imageAlt(logo)}
                  className="object-contain"
                  fill
                  sizes="(max-width: 640px) 176px, (max-width: 1024px) 224px, 256px"
                  src={imageSrc(logo)}
                />
              ) : null}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function ContactBlock({ section }: { section: SectionValue }) {
  const siteSettings = useSiteSettings();
  const channels = section.channels?.length
    ? section.channels
    : siteSettings?.contactChannels?.length
      ? siteSettings.contactChannels
    : fallbackSections[7].channels || [];
  const graphic = section.graphic || contact.graphic;

  return (
    <section
      id="contact"
      className="px-5 py-10 sm:px-6 lg:px-8"
      style={{ backgroundColor: section.backgroundColor || "white" }}
    >
      <div
        className="font-childfund-sans mx-auto max-w-7xl overflow-hidden rounded-t-[22px] text-white"
        style={{
          backgroundColor: brandColors.lightGreen,
          fontFamily:
            "var(--font-childfund-sans), Arial, Helvetica, sans-serif",
        }}
      >
        <div className="grid gap-16 px-8 pb-12 pt-10 sm:px-12 sm:pt-14 lg:grid-cols-[1.25fr_1fr] lg:px-16">
          <p className="max-w-xl text-lg font-normal leading-snug sm:text-2xl">
            {section.message || contact.message}
          </p>

          <div className="flex flex-col gap-8 pt-1 text-lg font-medium leading-none sm:text-2xl lg:justify-start">
            {channels.map((channel, index) => {
              const Icon = contactIcons[channel.type || "email"];

              return (
                <a
                  className="flex items-center gap-4 transition hover:opacity-80"
                  href={channel.href || "#"}
                  key={`${channel.href || channel.label}-${index}`}
                >
                  <Icon
                    aria-hidden="true"
                    className="size-8 shrink-0 sm:size-9"
                    style={{ color: brandColors.neonGreen }}
                  />
                  <span>{channel.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        {imageSrc(graphic) ? (
          <div className="relative">
            <div className="absolute inset-x-0 bottom-0 h-[18%] bg-white" />
            <Image
              alt={imageAlt(graphic)}
              className="relative block h-auto w-full"
              height={imageSize(graphic, contact.graphic.height).height}
              src={imageSrc(graphic)}
              width={imageSize(graphic, contact.graphic.width).width}
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}

function TextBlock({ section }: { section: SectionValue }) {
  return (
    <section className="bg-white text-[#0B3D25]">
      <div className="mx-auto max-w-4xl px-5 py-16 sm:px-6 lg:px-8">
        {section.title ? (
          <h2 className="font-block text-4xl leading-none tracking-normal sm:text-5xl">
            {section.title}
          </h2>
        ) : null}
        <RichText blocks={section.body} className="mt-6 grid gap-4 text-base leading-7" />
      </div>
    </section>
  );
}

function FeatureCardsBlock({ section }: { section: SectionValue }) {
  return (
    <section className="bg-white text-[#0B3D25]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8">
        {section.title ? (
          <h2 className="text-center font-block text-4xl leading-none tracking-normal sm:text-5xl">
            {section.title}
          </h2>
        ) : null}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {section.items?.map((item) => (
            <article className="rounded-2xl bg-[#FDF0E3] p-6" key={item._key || item.title}>
              {imageSrc(item.image) ? (
                <Image
                  alt={imageAlt(item.image)}
                  className="mb-5 h-52 w-full rounded-xl object-cover"
                  height={360}
                  src={imageSrc(item.image)}
                  width={540}
                />
              ) : null}
              <h3 className="font-block text-2xl leading-none tracking-normal">
                {item.title}
              </h3>
              {item.description ? (
                <p className="mt-3 text-sm leading-6">{item.description}</p>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function LogoGridBlock({ section }: { section: SectionValue }) {
  return (
    <section className="bg-white px-5 py-14 sm:px-6 sm:py-16 lg:px-8">
      {section.title ? (
        <h2 className="mb-10 text-center font-block text-4xl leading-none tracking-normal text-[#0B3D25] sm:text-5xl">
          {section.title}
        </h2>
      ) : null}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-14 gap-y-10">
        {section.logos?.map((logo) => (
          <div
            className="relative h-20 w-44 sm:h-24 sm:w-56 lg:h-28 lg:w-64"
            key={imageSrc(logo)}
          >
            {imageSrc(logo) ? (
              <Image
                alt={imageAlt(logo)}
                className="object-contain"
                fill
                sizes="(max-width: 640px) 176px, (max-width: 1024px) 224px, 256px"
                src={imageSrc(logo)}
              />
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}

export function SanityHomepageSections({
  sections,
}: SanityHomepageSectionsProps) {
  const pageSections = sections?.length ? sections : fallbackSections;

  return (
    <>
      {pageSections.map((section) => {
        switch (section._type) {
          case "heroSection":
            return <HeroBlock key={section._key} section={section} />;
          case "homepageQuote":
            return <QuoteBlock key={section._key} section={section} />;
          case "homepageVision":
            return <VisionBlock key={section._key} section={section} />;
          case "homepageMission":
            return <MissionBlock key={section._key} section={section} />;
          case "homepageValues":
            return <ValuesBlock key={section._key} section={section} />;
          case "homepageStories":
            return <StoriesBlock key={section._key} section={section} />;
          case "homepageSupporters":
            return <SupportersBlock key={section._key} section={section} />;
          case "homepageContact":
          case "contactBand":
            return <ContactBlock key={section._key} section={section} />;
          case "textSection":
            return <TextBlock key={section._key} section={section} />;
          case "featureCards":
            return <FeatureCardsBlock key={section._key} section={section} />;
          case "logoGrid":
            return <LogoGridBlock key={section._key} section={section} />;
          default:
            return null;
        }
      })}
    </>
  );
}
