import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ContactSection } from "../ContactSection";
import { FeaturedVideosSection } from "../media-press-release/FeaturedVideosSection";
import { MediaReleasesSection } from "../media-press-release/MediaReleasesSection";
import { PublicationsSection } from "../media-press-release/PublicationsSection";
import { OpportunityOpeningsSanitySection } from "../opportunity/OpportunityOpeningsSanitySection";
import { StoriesSanityListingSection } from "../stories/StoriesSanityListingSection";
import { brandColors } from "../../data/site";

type ImageValue = {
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

type PortableTextBlock = {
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
  src?: string;
  alt?: string;
  caption?: string;
  width?: number;
  height?: number;
  image?: ImageValue;
};

type GenericItem =
  | null
  | string
  | {
      _key?: string;
      number?: string;
      title?: string;
      label?: string;
      description?: string;
      text?: string;
      value?: unknown;
      variant?: string;
      icon?: ImageValue;
      image?: ImageValue;
    };

type GenericSection = {
  _key?: string;
  _type?: string;
  title?: string;
  titleLines?: string[];
  highlight?: string;
  intro?: string;
  lead?: string;
  text?: string;
  label?: string;
  body?: PortableTextBlock[];
  backgroundColor?: string;
  image?: ImageValue;
  background?: ImageValue;
  rawItems?: GenericItem[];
  items?: GenericItem[];
  cards?: (
    | null
    | {
        _key?: string;
        title?: string;
        variant?: string;
        icon?: ImageValue;
        image?: ImageValue;
      }
  )[];
  cta?: {
    label?: string;
    href?: string;
  };
  logos?: (ImageValue | null)[];
  members?: (
    | null
    | {
        _id?: string;
        name?: string;
        role?: string;
        photo?: ImageValue;
      }
  )[];
  partners?: (
    | null
    | {
        _id?: string;
        name?: string;
        description?: string;
        logo?: ImageValue;
        website?: string;
      }
  )[];
  collaborators?: (
    | null
    | {
        _id?: string;
        name?: string;
        logo?: ImageValue;
        website?: string;
      }
  )[];
};

export type GenericSanityPage = {
  sections?: GenericSection[] | null;
};

function imageSrc(image?: ImageValue | PortableTextBlock | null) {
  return image?.src || "";
}

function imageAlt(image?: ImageValue | PortableTextBlock | null) {
  return image?.alt || "";
}

function imageSize(
  image: ImageValue | PortableTextBlock | undefined | null,
  fallback: number,
) {
  return {
    width: image?.width || fallback,
    height: image?.height || fallback,
  };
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
        >
          {content}
        </a>
      );
    }
  });

  return <span key={span._key || span.text}>{content}</span>;
}

function RichText({ blocks }: { blocks?: PortableTextBlock[] }) {
  if (!blocks?.length) {
    return null;
  }

  return (
    <div className="grid gap-5 text-base leading-7 sm:text-lg sm:leading-8">
      {blocks.map((block) => {
        const key = block._key || `${block._type}-${block.title || block.text}`;

        if (block._type === "storyImage") {
          const image = block.image || block;
          const src = imageSrc(image);

          if (!src) {
            return null;
          }

          return (
            <figure className="my-4" key={key}>
              <Image
                alt={block.alt || imageAlt(image)}
                className="h-auto w-full rounded-2xl object-cover"
                height={imageSize(image, 720).height}
                src={src}
                width={imageSize(image, 1080).width}
              />
              {block.caption || image.caption ? (
                <figcaption className="mt-3 text-sm opacity-70">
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
            <blockquote className="border-l-4 border-current/30 pl-5 text-xl font-semibold leading-8" key={key}>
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

function HeroSection({ section }: { section: GenericSection }) {
  const titleLines = section.titleLines?.length
    ? section.titleLines
    : section.title
      ? [section.title]
      : [];

  return (
    <section
      className="relative overflow-hidden px-5 py-20 text-white sm:px-6 lg:px-8 lg:py-28"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div
        aria-hidden="true"
        className="absolute right-[-40vw] top-[-55vw] aspect-square w-[90vw] rounded-full lg:right-[-18rem] lg:top-[-28rem] lg:w-[58rem]"
        style={{ backgroundColor: brandColors.lightGreen }}
      />
      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
        <h1 className="font-block-random-2 text-5xl uppercase leading-none tracking-normal sm:text-7xl lg:text-8xl">
          {titleLines.map((line) => (
            <span
              className="block"
              key={line}
              style={{
                color: line === section.highlight ? brandColors.neonGreen : "white",
              }}
            >
              {line}
            </span>
          ))}
        </h1>
        {imageSrc(section.image) ? (
          <Image
            alt={imageAlt(section.image)}
            className="h-auto w-full rounded-2xl object-cover"
            height={imageSize(section.image, 600).height}
            priority
            src={imageSrc(section.image)}
            width={imageSize(section.image, 720).width}
          />
        ) : null}
      </div>
    </section>
  );
}

function TextSection({ section }: { section: GenericSection }) {
  return (
    <section className="bg-white px-5 py-14 text-[#0B3D25] sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-4xl">
        {section.title ? (
          <h2 className="mb-7 font-block text-4xl leading-none tracking-normal sm:text-5xl">
            {section.title}
          </h2>
        ) : null}
        <RichText blocks={section.body} />
      </div>
    </section>
  );
}

function FeatureCards({ section }: { section: GenericSection }) {
  return (
    <section className="bg-white px-5 py-14 text-[#0B3D25] sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        {section.title ? (
          <h2 className="text-center font-block text-4xl leading-none tracking-normal sm:text-5xl">
            {section.title}
          </h2>
        ) : null}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {section.items?.map((item) => {
            if (!item || typeof item === "string") {
              return null;
            }

            return (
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
            );
          })}
        </div>
      </div>
    </section>
  );
}

function LogoGrid({ section }: { section: GenericSection }) {
  const logos = [
    ...(section.logos || []),
    ...(section.collaborators || [])
      .map((collaborator) => collaborator?.logo)
      .filter((logo): logo is ImageValue => Boolean(logo?.src)),
  ];

  return (
    <section className="bg-white px-5 py-14 text-[#0B3D25] sm:px-6 lg:px-8 lg:py-20">
      {section.title ? (
        <h2 className="mb-10 text-center font-block text-4xl leading-none tracking-normal sm:text-5xl">
          {section.title}
        </h2>
      ) : null}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-14 gap-y-10">
        {logos.map((logo) => (
          <div className="relative h-24 w-56" key={imageSrc(logo)}>
            {imageSrc(logo) ? (
              <Image
                alt={imageAlt(logo)}
                className="object-contain"
                fill
                sizes="224px"
                src={imageSrc(logo)}
              />
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}

function BigTitleHero({ section }: { section: GenericSection }) {
  const titleLines = section.titleLines?.length
    ? section.titleLines
    : section.title
      ? [section.title]
      : [];

  return (
    <section
      className="relative min-h-[560px] overflow-hidden text-white lg:min-h-[calc(100svh-70px)]"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 z-0 h-[52%] w-[82vw] sm:h-[58%] lg:h-[80%] lg:w-[42vw] xl:w-[43vw]"
        style={{
          backgroundColor: brandColors.lightGreen,
          borderTopLeftRadius: "999px",
          borderBottomLeftRadius: "24px",
          borderTopRightRadius: "18px",
        }}
      />
      <div className="relative z-10 mx-auto flex min-h-[560px] w-full max-w-7xl items-end px-5 pb-10 pt-32 sm:px-6 sm:pb-12 lg:min-h-[calc(100svh-70px)] lg:px-8 lg:pb-[9vh] lg:pt-0">
        <h1 className="font-block-random-2 text-6xl uppercase leading-none tracking-normal sm:text-7xl md:text-8xl lg:text-[7.5rem] xl:text-[8.5rem]">
          {titleLines.map((line) => (
            <span
              className="mt-5 block first:mt-0 lg:mt-8"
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

function PartnersCollaboratorsSanityHero({
  section,
}: {
  section: GenericSection;
}) {
  const titleLines = section.titleLines?.length
    ? section.titleLines
    : section.title
      ? [section.title]
      : [];

  return (
    <section
      className="relative min-h-[560px] overflow-hidden text-white lg:min-h-[calc(100svh-70px)]"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[-132vw] z-0 aspect-square w-[164vw] -translate-x-1/2 rounded-full sm:top-[-126vw] sm:w-[154vw] lg:top-[-120vw] lg:w-[144vw]"
        style={{ backgroundColor: brandColors.lightGreen }}
      />

      <div className="relative z-10 mx-auto flex min-h-[560px] w-full max-w-7xl items-end px-5 pb-10 pt-44 sm:px-6 sm:pb-12 lg:min-h-[calc(100svh-70px)] lg:px-8 lg:pb-[8vh] lg:pt-0">
        <h1 className="font-block-random-2 text-4xl uppercase leading-none tracking-normal sm:text-6xl md:text-7xl lg:text-[7.25rem] xl:text-[8rem] 2xl:text-[8.75rem]">
          {titleLines.map((line) => (
            <span
              className="mt-5 block first:mt-0 lg:mt-7"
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

function ImageHero({ section }: { section: GenericSection }) {
  const titleLines = section.titleLines?.length
    ? section.titleLines
    : section.title
      ? [section.title]
      : [];

  return (
    <section className="relative isolate min-h-[430px] overflow-hidden px-5 text-white sm:px-6 lg:min-h-[520px] lg:px-8">
      {imageSrc(section.image) ? (
        <Image
          alt={imageAlt(section.image)}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          height={imageSize(section.image, 720).height}
          priority
          src={imageSrc(section.image)}
          width={imageSize(section.image, 1280).width}
        />
      ) : (
        <div
          className="absolute inset-0 -z-20"
          style={{ backgroundColor: brandColors.darkGreen }}
        />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/50 via-black/18 to-black/5" />

      <div className="mx-auto flex min-h-[430px] w-full max-w-7xl items-end pb-12 pt-24 lg:min-h-[520px] lg:pb-16">
        <h1 className="font-block text-5xl uppercase leading-none tracking-normal sm:text-6xl lg:text-7xl">
          {titleLines.map((line) => (
            <span
              className="mt-3 block first:mt-0"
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

function QuotePillsSection({ section }: { section: GenericSection }) {
  const items = section.items?.some(Boolean) ? section.items : section.rawItems;

  return (
    <section className="text-[#0B3D25]" style={{ backgroundColor: "#FDF0E3" }}>
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-14 sm:px-6 sm:py-16 lg:grid-cols-[38%_1fr] lg:items-center lg:gap-16 lg:px-8">
        <div>
          <p
            aria-hidden="true"
            className="font-block-random-2 text-[10rem] leading-[0.72] tracking-normal sm:text-[13rem]"
            style={{ color: brandColors.darkGreen }}
          >
            &quot;
          </p>
          {section.lead ? (
            <p className="font-childfund-sans mt-6 max-w-md text-2xl font-semibold leading-tight sm:text-3xl">
              {section.lead}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-6">
          {items?.map((item) => {
            if (!item) {
              return null;
            }

            const value = typeof item === "string" ? item : item.value;
            const text =
              typeof item === "string"
                ? item
                : item.text ||
                  item.title ||
                  (typeof value === "string" ? value : undefined);

            if (!text) {
              return null;
            }

            return (
            <p
              className="font-childfund-sans rounded-full px-8 py-6 text-center text-lg font-semibold leading-tight text-white sm:px-10 sm:text-xl"
              key={typeof item === "string" ? item : item._key || text}
              style={{ backgroundColor: brandColors.darkGreen }}
            >
              {text}
            </p>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProgramThemeCards({ section }: { section: GenericSection }) {
  return (
    <section
      className="px-5 py-16 text-white sm:px-6 sm:py-20 lg:px-8"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div className="mx-auto w-full max-w-7xl">
        {section.intro ? (
          <p className="font-childfund-sans mx-auto max-w-2xl text-center text-xl font-bold leading-tight sm:text-2xl">
            {section.intro}
          </p>
        ) : null}

        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {section.cards?.map((card) => {
            if (!card) {
              return null;
            }

            const isGreen = card.variant === "green";
            const image = card.icon || card.image;

            return (
              <article
                className="flex min-h-[260px] flex-col items-center rounded-[28px] px-6 py-8 text-center sm:min-h-[290px] lg:min-h-[310px]"
                key={card._key || card.title}
                style={{
                  backgroundColor: isGreen ? brandColors.lightGreen : "white",
                  color: isGreen ? "white" : brandColors.darkGreen,
                }}
              >
                <h2 className="font-childfund-sans text-xl font-bold leading-tight sm:text-2xl">
                  {card.title}
                </h2>
                {imageSrc(image) ? (
                  <div className="mt-10 flex h-32 w-full items-center justify-center sm:mt-12 sm:h-36">
                    <Image
                      alt={imageAlt(image)}
                      className="h-auto max-h-32 w-auto max-w-[78%] sm:max-h-36"
                      height={imageSize(image, 160).height}
                      src={imageSrc(image)}
                      width={imageSize(image, 160).width}
                    />
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function LeadershipSection({ section }: { section: GenericSection }) {
  return (
    <section
      className="overflow-hidden px-5 py-14 sm:px-6 sm:py-16 lg:px-8"
      style={{ backgroundColor: brandColors.neonGreen }}
    >
      <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center">
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:max-w-2xl">
          {section.members?.map((member) => (
            member ? (
            <article
              className="font-childfund-sans flex min-h-[300px] flex-col items-center rounded-[18px] px-4 py-8 text-center text-white"
              key={member._id || member.name}
              style={{ backgroundColor: brandColors.darkGreen }}
            >
              {imageSrc(member.photo) ? (
                <Image
                  alt={imageAlt(member.photo) || member.name || ""}
                  className="size-28 rounded-full object-cover sm:size-32"
                  height={imageSize(member.photo, 160).height}
                  src={imageSrc(member.photo)}
                  width={imageSize(member.photo, 160).width}
                />
              ) : null}
              <h3 className="mt-8 text-base font-bold leading-tight sm:text-lg">
                {member.name}
              </h3>
              {member.role ? (
                <p className="mt-4 max-w-32 text-xs leading-tight sm:text-sm">
                  {member.role}
                </p>
              ) : null}
            </article>
            ) : null
          ))}
        </div>

        <div className="flex flex-col items-center text-center lg:items-end lg:self-stretch lg:py-4 lg:text-right">
          <h2
            className="font-block text-5xl uppercase leading-tight tracking-normal sm:text-6xl lg:text-6xl xl:text-7xl"
            style={{ color: brandColors.darkGreen }}
          >
            {section.titleLines?.map((line) => (
              <span className="block" key={line}>
                {line}
              </span>
            ))}
          </h2>
          {section.cta?.href && section.cta.label ? (
            <Link
              className="font-childfund-sans mt-10 flex h-12 items-center justify-center rounded-full px-8 text-sm font-bold uppercase text-white transition hover:brightness-110 sm:text-base lg:mt-auto"
              href={section.cta.href}
              style={{ backgroundColor: brandColors.darkGreen }}
            >
              {section.cta.label}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function PartnersIntro({ section }: { section: GenericSection }) {
  return (
    <section className="relative overflow-hidden text-white">
      {imageSrc(section.background) ? (
        <Image
          alt={imageAlt(section.background)}
          className="object-cover"
          fill
          sizes="100vw"
          src={imageSrc(section.background)}
        />
      ) : null}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: `${brandColors.lightGreen}d9` }}
      />
      <div className="relative z-10 mx-auto grid min-h-[340px] w-full max-w-7xl gap-10 px-5 py-16 sm:min-h-[380px] sm:px-6 md:grid-cols-[1fr_0.7fr] md:items-center lg:min-h-[420px] lg:px-8">
        <p className="font-childfund-sans max-w-xl text-xl font-semibold leading-tight sm:text-2xl">
          {section.text}
        </p>
        <div className="flex flex-col items-start md:items-center">
          <p
            aria-hidden="true"
            className="font-block-random-2 text-[9rem] leading-[0.68] tracking-normal sm:text-[12rem]"
          >
            &quot;
          </p>
          <h2 className="font-block text-3xl uppercase leading-none tracking-normal sm:text-4xl">
            {section.label}
          </h2>
        </div>
      </div>
    </section>
  );
}

function PartnersList({ section }: { section: GenericSection }) {
  return (
    <section
      className="px-5 py-14 sm:px-6 sm:py-16 lg:px-8"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div className="mx-auto grid w-full max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {section.partners?.map((partner) => (
          partner ? (
          <article
            className="font-childfund-sans flex min-h-[360px] flex-col items-center rounded-[28px] bg-white px-6 py-8 text-center"
            key={partner._id || partner.name}
            style={{ color: brandColors.darkGreen }}
          >
            {imageSrc(partner.logo) ? (
              <div className="flex h-32 w-full items-center justify-center">
                <Image
                  alt={imageAlt(partner.logo) || partner.name || ""}
                  className="h-auto max-h-28 w-auto max-w-[82%]"
                  height={imageSize(partner.logo, 120).height}
                  src={imageSrc(partner.logo)}
                  width={imageSize(partner.logo, 220).width}
                />
              </div>
            ) : null}
            <h2 className="mt-6 text-base font-bold leading-tight">
              {partner.name}
            </h2>
            {partner.description ? (
              <p className="mt-auto pt-8 text-xs font-medium leading-tight">
                {partner.description}
              </p>
            ) : null}
          </article>
          ) : null
        ))}
      </div>
    </section>
  );
}

function CollaboratorsIntro({ section }: { section: GenericSection }) {
  return (
    <section
      className="px-5 py-16 sm:px-6 sm:py-20 lg:px-8"
      style={{
        backgroundColor: brandColors.neonGreen,
        color: brandColors.darkGreen,
      }}
    >
      <div className="mx-auto grid min-h-[200px] w-full max-w-7xl gap-8 md:grid-cols-[0.7fr_1fr] md:items-center lg:min-h-[260px]">
        <div>
          <p
            aria-hidden="true"
            className="font-block-random-2 text-[8rem] leading-[0.65] tracking-normal"
          >
            &quot;
          </p>
          <h2 className="font-block text-3xl uppercase leading-none tracking-normal sm:text-4xl">
            {section.label}
          </h2>
        </div>
        <p className="font-childfund-sans max-w-xl text-left text-xl font-semibold leading-tight md:ml-auto md:text-right sm:text-2xl">
          {section.text}
        </p>
      </div>
    </section>
  );
}

export function GenericSanityPageSections({ sections }: GenericSanityPage) {
  if (!sections?.length) {
    return null;
  }

  return (
    <>
      {sections.map((section) => {
        switch (section._type) {
          case "heroSection":
            return <HeroSection key={section._key} section={section} />;
          case "theoryTeamHero":
          case "mediaPressReleaseHero":
            return <BigTitleHero key={section._key} section={section} />;
          case "partnersCollaboratorsHero":
            return (
              <PartnersCollaboratorsSanityHero
                key={section._key}
                section={section}
              />
            );
          case "storiesHero":
          case "opportunityHero":
            return <ImageHero key={section._key} section={section} />;
          case "theoryTeamPovertyReasons":
            return <QuotePillsSection key={section._key} section={section} />;
          case "theoryTeamProgramThemes":
            return <ProgramThemeCards key={section._key} section={section} />;
          case "theoryTeamLeadership":
            return <LeadershipSection key={section._key} section={section} />;
          case "partnersIntro":
            return <PartnersIntro key={section._key} section={section} />;
          case "partnersList":
            return <PartnersList key={section._key} section={section} />;
          case "collaboratorsIntro":
            return <CollaboratorsIntro key={section._key} section={section} />;
          case "collaboratorsLogoGrid":
            return <LogoGrid key={section._key} section={section} />;
          case "storiesListing":
            return <StoriesSanityListingSection key={section._key} />;
          case "featuredVideosSection":
            return <FeaturedVideosSection key={section._key} />;
          case "publicationTopicsSection":
            return <PublicationsSection key={section._key} />;
          case "mediaReleasesSection":
            return <MediaReleasesSection key={section._key} />;
          case "opportunityOpenings":
            return <OpportunityOpeningsSanitySection key={section._key} />;
          case "textSection":
            return <TextSection key={section._key} section={section} />;
          case "featureCards":
            return <FeatureCards key={section._key} section={section} />;
          case "logoGrid":
            return <LogoGrid key={section._key} section={section} />;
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
