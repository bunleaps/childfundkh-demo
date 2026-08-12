"use client";

import Image from "next/image";
import { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { ContactSection } from "../ContactSection";
import {
  brandColors,
  whatWeDoChildProtection,
  whatWeDoChildProtectionPrograms,
  whatWeDoDisasterPrograms,
  whatWeDoDisasterRisk,
  whatWeDoEducationQuote,
  whatWeDoEducationWidget,
  whatWeDoHealth,
  whatWeDoSocialEmotional,
} from "../../data/site";

type ImageValue = {
  src?: string;
  alt?: string;
  caption?: string;
  width?: number;
  height?: number;
};

type PillVariant = "green" | "cream";
type EducationVariant = "lightGreen" | "red" | "neon";

type SectionValue = {
  _key?: string;
  _type?: string;
  title?: string;
  titleLines?: string[];
  highlight?: string;
  label?: string;
  text?: string;
  backgroundColor?: string;
  image?: ImageValue;
  background?: ImageValue;
  items?: Array<{
    _key?: string;
    number?: string;
    title?: string;
    description?: string;
    label?: string;
    variant?: PillVariant | EducationVariant;
    wide?: boolean;
    background?: ImageValue;
  }>;
  cards?: Array<{
    _key?: string;
    title?: string;
    icon?: ImageValue;
  }>;
  programs?: string[];
};

type SanityWhatWeDoSectionsProps = {
  sections?: SectionValue[] | null;
};

const educationVariantStyles = {
  lightGreen: {
    backgroundColor: brandColors.lightGreen,
    color: "white",
    activeTitleColor: brandColors.neonGreen,
    activeTextColor: "white",
  },
  red: {
    backgroundColor: brandColors.brightRed,
    color: "white",
    activeTitleColor: brandColors.neonGreen,
    activeTextColor: "white",
  },
  neon: {
    backgroundColor: brandColors.neonGreen,
    color: brandColors.darkGreen,
    activeTitleColor: brandColors.darkGreen,
    activeTextColor: brandColors.darkGreen,
  },
} as const;

const pillStyles = {
  green: {
    backgroundColor: brandColors.lightGreen,
    color: "white",
  },
  cream: {
    backgroundColor: "#FDF0E3",
    color: brandColors.darkGreen,
  },
} as const;

const fallbackSections: SectionValue[] = [
  {
    _key: "fallback-what-we-do-hero",
    _type: "whatWeDoHero",
    titleLines: ["WHAT", "WE DO"],
    highlight: "WE DO",
    image: {
      src: "/assets/what-we-do/hero.png",
      alt: "Smiling Cambodian child",
      width: 511,
      height: 554,
    },
  },
  {
    _key: "fallback-education-quote",
    _type: "whatWeDoEducationQuote",
    ...whatWeDoEducationQuote,
  },
  {
    _key: "fallback-education-carousel",
    _type: "whatWeDoEducationCarousel",
    background: whatWeDoEducationWidget.background,
    items: whatWeDoEducationWidget.items.map((item) => ({
      ...item,
      background: whatWeDoEducationWidget.background,
    })),
  },
  {
    _key: "fallback-disaster-risk",
    _type: "whatWeDoSplitStatement",
    titleLines: [...whatWeDoDisasterRisk.title],
    text: whatWeDoDisasterRisk.text,
  },
  {
    _key: "fallback-disaster-programs",
    _type: "whatWeDoImagePills",
    image: whatWeDoDisasterPrograms.image,
    items: whatWeDoDisasterPrograms.items.map((item) => ({ ...item })),
  },
  {
    _key: "fallback-health",
    _type: "whatWeDoHealth",
    title: whatWeDoHealth.title,
    text: whatWeDoHealth.text,
    image: whatWeDoHealth.image,
    cards: whatWeDoHealth.cards.map((card) => ({ ...card })),
  },
  {
    _key: "fallback-child-protection",
    _type: "whatWeDoImageQuote",
    titleLines: [...whatWeDoChildProtection.title],
    text: whatWeDoChildProtection.text,
    background: whatWeDoChildProtection.background,
  },
  {
    _key: "fallback-child-protection-programs",
    _type: "whatWeDoPillList",
    items: whatWeDoChildProtectionPrograms.map((item) => ({ ...item })),
  },
  {
    _key: "fallback-social-learning",
    _type: "whatWeDoSocialLearning",
    titleLines: [...whatWeDoSocialEmotional.title],
    text: whatWeDoSocialEmotional.text,
    image: whatWeDoSocialEmotional.image,
    programs: [...whatWeDoSocialEmotional.programs],
  },
  {
    _key: "fallback-contact",
    _type: "contactBand",
    backgroundColor: brandColors.darkGreen,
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

function HeroBlock({ section }: { section: SectionValue }) {
  const heroImage = section.image || fallbackSections[0].image;
  const titleLines = section.titleLines?.length
    ? section.titleLines
    : ["WHAT", "WE DO"];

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
                color:
                  line === section.highlight ? brandColors.neonGreen : "white",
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

function EducationQuoteBlock({ section }: { section: SectionValue }) {
  return (
    <section
      className="text-[#0B3D25]"
      style={{ backgroundColor: "#FDF0E3" }}
    >
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 py-10 sm:px-6 sm:py-12 md:grid-cols-[30%_1fr] md:items-center md:gap-12 lg:px-8 lg:py-14">
        <div className="flex flex-col items-start">
          <p
            aria-hidden="true"
            className="font-block-random-2 text-[9rem] leading-[0.72] tracking-normal sm:text-[12rem] md:text-[13.5rem]"
            style={{ color: brandColors.darkGreen }}
          >
            &quot;
          </p>
          <h2 className="font-block-random-2 text-4xl uppercase leading-none tracking-normal sm:text-5xl">
            {section.label || whatWeDoEducationQuote.label}
          </h2>
        </div>

        <p className="mx-auto max-w-2xl whitespace-pre-line text-center text-xl leading-snug sm:text-2xl md:ml-auto md:mr-0 md:text-right lg:text-[1.75rem]">
          {section.text || whatWeDoEducationQuote.text}
        </p>
      </div>
    </section>
  );
}

function EducationCarouselBlock({ section }: { section: SectionValue }) {
  const items = section.items?.length
    ? section.items
    : fallbackSections[2].items || [];
  const [activeIndex, setActiveIndex] = useState(0);

  function showPrevious() {
    setActiveIndex((current) => (current === 0 ? items.length - 1 : current - 1));
  }

  function showNext() {
    setActiveIndex((current) => (current + 1) % items.length);
  }

  if (!items.length) {
    return null;
  }

  return (
    <section
      className="px-5 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-5 lg:flex-row lg:items-stretch">
        {items.map((item, index) => {
          const isActive = index === activeIndex;
          const styles =
            educationVariantStyles[
              (item.variant as EducationVariant) || "lightGreen"
            ];

          if (isActive) {
            const itemBackground = item.background || section.background;

            return (
              <article
                aria-label={`${item.number || index + 1}. ${item.title || "Education item"}`}
                className="relative min-h-[300px] overflow-hidden rounded-[24px] bg-cover bg-center transition-all duration-500 sm:min-h-[330px] lg:min-h-[272px] lg:flex-[1_1_0]"
                key={item._key || item.number || item.title}
                style={{
                  backgroundImage: imageSrc(itemBackground)
                    ? `url(${imageSrc(itemBackground)})`
                    : undefined,
                }}
              >
                <div
                  className="absolute inset-0"
                  style={{ backgroundColor: `${styles.backgroundColor}cc` }}
                />

                <div className="relative z-10 flex min-h-[300px] flex-col justify-between p-4 sm:min-h-[330px] sm:p-6 lg:min-h-[272px] lg:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className="flex size-10 items-center justify-center rounded-full bg-white text-lg font-semibold leading-none"
                      style={{ color: brandColors.darkGreen }}
                    >
                      {item.number || index + 1}
                    </span>

                    <div className="flex gap-3">
                      <button
                        aria-label="Show previous education item"
                        className="grid size-11 place-items-center rounded-full bg-white text-2xl transition hover:scale-105"
                        onClick={showPrevious}
                        style={{ color: styles.backgroundColor }}
                        type="button"
                      >
                        <FiChevronLeft aria-hidden="true" />
                      </button>
                      <button
                        aria-label="Show next education item"
                        className="grid size-11 place-items-center rounded-full bg-white text-2xl transition hover:scale-105"
                        onClick={showNext}
                        style={{ color: styles.backgroundColor }}
                        type="button"
                      >
                        <FiChevronRight aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="max-w-xl">
                    <h2
                      className="text-3xl font-bold leading-tight sm:text-4xl"
                      style={{ color: styles.activeTitleColor }}
                    >
                      {item.title}
                    </h2>
                    <p
                      className="mt-4 max-w-lg whitespace-pre-line text-lg font-medium leading-snug sm:text-xl"
                      style={{ color: styles.activeTextColor }}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          }

          return (
            <button
              aria-label={`Open ${item.title || "education item"}`}
              className="flex min-h-16 items-center gap-3 rounded-full px-4 py-3 text-left transition-all duration-300 hover:-translate-y-1 lg:min-h-0 lg:w-[62px] lg:shrink-0 lg:flex-col lg:justify-start lg:px-0 lg:py-4"
              key={item._key || item.number || item.title}
              onClick={() => setActiveIndex(index)}
              style={{
                backgroundColor: styles.backgroundColor,
                color: styles.color,
              }}
              type="button"
            >
              <span
                className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-lg font-semibold leading-none"
                style={{ color: brandColors.darkGreen }}
              >
                {item.number || index + 1}
              </span>
              <span className="text-base font-medium leading-tight lg:mt-2 lg:rotate-180 lg:[writing-mode:vertical-rl]">
                {item.title}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function SplitStatementBlock({ section }: { section: SectionValue }) {
  const titleLines = section.titleLines?.length
    ? section.titleLines
    : [...whatWeDoDisasterRisk.title];

  return (
    <section
      className="px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      style={{
        backgroundColor: brandColors.neonGreen,
        color: brandColors.darkGreen,
      }}
    >
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.85fr_1fr] md:items-center">
        <p className="max-w-xl whitespace-pre-line text-2xl leading-tight sm:text-3xl md:text-left">
          {section.text || whatWeDoDisasterRisk.text}
        </p>

        <h2 className="font-block-random-2 text-4xl uppercase leading-none tracking-normal sm:text-5xl md:text-right lg:text-6xl">
          {titleLines.map((line) => (
            <span className="block" key={line}>
              {line}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}

function ImagePillsBlock({ section }: { section: SectionValue }) {
  const image = section.image || whatWeDoDisasterPrograms.image;
  const items = section.items?.length
    ? section.items
    : fallbackSections[4].items || [];

  return (
    <section
      className="px-5 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.5fr_0.95fr] lg:items-center">
        {imageSrc(image) ? (
          <div className="overflow-hidden rounded-[28px] sm:rounded-[34px]">
            <Image
              alt={imageAlt(image)}
              className="aspect-[1050/650] h-auto w-full object-cover"
              height={imageSize(image, 650).height}
              src={imageSrc(image)}
              width={imageSize(image, 1050).width}
            />
          </div>
        ) : null}

        <div className="flex flex-col gap-4 sm:gap-5">
          {items.map((item) => {
            const styles = pillStyles[(item.variant as PillVariant) || "green"];

            return (
              <div
                className="flex min-h-16 items-center justify-center rounded-full px-6 py-4 text-center text-lg font-medium leading-tight sm:min-h-[72px] sm:text-xl"
                key={item._key || item.label}
                style={{
                  backgroundColor: styles.backgroundColor,
                  color: styles.color,
                }}
              >
                {item.label}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function HealthBlock({ section }: { section: SectionValue }) {
  const image = section.image || whatWeDoHealth.image;
  const cards = section.cards?.length ? section.cards : fallbackSections[5].cards || [];

  return (
    <section
      className="px-5 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16"
      style={{
        backgroundColor: brandColors.neonGreen,
        color: brandColors.darkGreen,
      }}
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.25fr] lg:items-center">
        <div className="text-center">
          <h2 className="font-block-random-2 text-4xl uppercase leading-none tracking-normal sm:text-5xl lg:text-6xl">
            {section.title || whatWeDoHealth.title}
          </h2>
          <p className="mx-auto mt-6 max-w-xl whitespace-pre-line text-2xl leading-tight sm:text-3xl">
            {section.text || whatWeDoHealth.text}
          </p>

          <div className="mt-9 grid gap-5 sm:grid-cols-2">
            {cards.map((card) => (
              <article
                className="flex min-h-[210px] flex-col items-center justify-center gap-8 rounded-[28px] px-6 py-7 text-center text-white sm:min-h-[240px] sm:gap-10 sm:rounded-[34px]"
                key={card._key || card.title}
                style={{ backgroundColor: brandColors.darkGreen }}
              >
                <h3 className="font-childfund-sans max-w-[13rem] text-lg font-medium leading-snug sm:text-xl">
                  {card.title}
                </h3>
                {imageSrc(card.icon) ? (
                  <Image
                    alt={imageAlt(card.icon)}
                    className="h-20 w-20 object-contain sm:h-24 sm:w-24"
                    height={imageSize(card.icon, 512).height}
                    src={imageSrc(card.icon)}
                    width={imageSize(card.icon, 512).width}
                  />
                ) : null}
              </article>
            ))}
          </div>
        </div>

        {imageSrc(image) ? (
          <div className="overflow-hidden rounded-[28px] sm:rounded-[34px]">
            <Image
              alt={imageAlt(image)}
              className="aspect-[1050/650] h-auto w-full object-cover"
              height={imageSize(image, 650).height}
              src={imageSrc(image)}
              width={imageSize(image, 1050).width}
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ImageQuoteBlock({ section }: { section: SectionValue }) {
  const background = section.background || whatWeDoChildProtection.background;
  const titleLines = section.titleLines?.length
    ? section.titleLines
    : [...whatWeDoChildProtection.title];

  return (
    <section
      aria-label={imageAlt(background)}
      className="relative min-h-[430px] overflow-hidden bg-cover bg-top px-5 py-14 text-white sm:min-h-[500px] sm:px-6 sm:py-16 lg:min-h-[560px] lg:px-8 lg:py-20"
      style={{
        backgroundImage: imageSrc(background)
          ? `url(${imageSrc(background)})`
          : undefined,
        backgroundPosition: "center top",
      }}
    >
      <div
        className="absolute inset-0"
        style={{ backgroundColor: `${brandColors.darkGreen}dd` }}
      />

      <div className="relative z-10 mx-auto grid min-h-[calc(430px-7rem)] max-w-7xl gap-10 sm:min-h-[calc(500px-8rem)] md:grid-cols-[1fr_0.9fr] lg:min-h-[calc(560px-10rem)]">
        <div className="self-end">
          <p
            aria-hidden="true"
            className="font-block-random-2 text-[9rem] leading-[0.72] tracking-normal sm:text-[12rem] md:text-[13.5rem]"
          >
            &quot;
          </p>
          <h2 className="font-block-random-2 mt-4 text-4xl uppercase leading-tight tracking-normal sm:text-5xl lg:text-6xl">
            {titleLines.map((line) => (
              <span className="block" key={line}>
                {line}
              </span>
            ))}
          </h2>
        </div>

        <p className="max-w-xl place-self-end whitespace-pre-line text-center text-2xl leading-tight sm:text-3xl md:text-right">
          {section.text || whatWeDoChildProtection.text}
        </p>
      </div>
    </section>
  );
}

function PillListBlock({ section }: { section: SectionValue }) {
  const items = section.items?.length
    ? section.items
    : fallbackSections[7].items || [];

  return (
    <section
      className="px-5 py-10 sm:px-6 sm:py-12 lg:px-8"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-4 sm:gap-5">
        {items.map((item) => {
          const styles = pillStyles[(item.variant as PillVariant) || "green"];

          return (
            <div
              className={[
                "flex min-h-14 items-center justify-center rounded-full px-6 py-3 text-center text-base font-medium leading-tight sm:min-h-[60px] sm:text-lg",
                item.wide
                  ? "w-full"
                  : "w-full sm:w-auto sm:min-w-[230px] lg:min-w-[0]",
              ].join(" ")}
              key={item._key || item.label}
              style={{
                backgroundColor: styles.backgroundColor,
                color: styles.color,
              }}
            >
              {item.label}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function SocialLearningBlock({ section }: { section: SectionValue }) {
  const image = section.image || whatWeDoSocialEmotional.image;
  const titleLines = section.titleLines?.length
    ? section.titleLines
    : [...whatWeDoSocialEmotional.title];
  const programs = section.programs?.length
    ? section.programs
    : [...whatWeDoSocialEmotional.programs];

  return (
    <section
      className="px-5 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16"
      style={{
        backgroundColor: brandColors.neonGreen,
        color: brandColors.darkGreen,
      }}
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_1.25fr] lg:items-center">
        {imageSrc(image) ? (
          <div className="mx-auto aspect-square w-full max-w-[520px] overflow-hidden rounded-[28px] sm:rounded-[34px] lg:mx-0">
            <Image
              alt={imageAlt(image)}
              className="h-full w-full object-cover"
              height={imageSize(image, 650).height}
              src={imageSrc(image)}
              width={imageSize(image, 1050).width}
            />
          </div>
        ) : null}

        <div className="text-center">
          <h2 className="font-block-random-2 text-4xl uppercase leading-none tracking-normal sm:text-5xl lg:text-6xl">
            {titleLines.map((line) => (
              <span className="block" key={line}>
                {line}
              </span>
            ))}
          </h2>

          <p className="mx-auto mt-8 max-w-2xl whitespace-pre-line text-2xl leading-tight sm:text-3xl">
            {section.text || whatWeDoSocialEmotional.text}
          </p>

          <div className="mt-9 grid gap-3 sm:grid-cols-2 sm:gap-4">
            {programs.map((program, index) => (
              <div
                className={[
                  "flex min-h-14 items-center justify-center rounded-full px-6 py-3 text-center text-base font-medium leading-tight text-white sm:text-lg",
                  index === 2 ? "sm:col-span-2" : "",
                ].join(" ")}
                key={program}
                style={{ backgroundColor: brandColors.darkGreen }}
              >
                {program}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SanityWhatWeDoSections({
  sections,
}: SanityWhatWeDoSectionsProps) {
  const pageSections = sections?.length ? sections : fallbackSections;

  return (
    <>
      {pageSections.map((section) => {
        switch (section._type) {
          case "whatWeDoHero":
          case "heroSection":
            return <HeroBlock key={section._key} section={section} />;
          case "whatWeDoEducationQuote":
            return <EducationQuoteBlock key={section._key} section={section} />;
          case "whatWeDoEducationCarousel":
            return <EducationCarouselBlock key={section._key} section={section} />;
          case "whatWeDoSplitStatement":
            return <SplitStatementBlock key={section._key} section={section} />;
          case "whatWeDoImagePills":
            return <ImagePillsBlock key={section._key} section={section} />;
          case "whatWeDoHealth":
            return <HealthBlock key={section._key} section={section} />;
          case "whatWeDoImageQuote":
            return <ImageQuoteBlock key={section._key} section={section} />;
          case "whatWeDoPillList":
            return <PillListBlock key={section._key} section={section} />;
          case "whatWeDoSocialLearning":
            return <SocialLearningBlock key={section._key} section={section} />;
          case "contactBand":
            return (
              <ContactSection
                backgroundColor={section.backgroundColor || brandColors.darkGreen}
                key={section._key}
              />
            );
          default:
            return null;
        }
      })}
    </>
  );
}
