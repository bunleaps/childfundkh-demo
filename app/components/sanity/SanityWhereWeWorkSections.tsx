import Image from "next/image";
import { FaEnvelope, FaGlobe, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import { ContactSection } from "../ContactSection";
import {
  brandColors,
  whereWeWorkHero,
  whereWeWorkHistory,
  whereWeWorkOffices,
} from "../../data/site";

type ImageValue = {
  src?: string;
  alt?: string;
  caption?: string;
  width?: number;
  height?: number;
};

type OfficeValue = {
  _id?: string;
  _key?: string;
  name?: string;
  image?: ImageValue;
  address?: string;
  mailbox?: string;
  phone?: string;
  mapUrl?: string;
  sortOrder?: number;
};

type HistoryItem = {
  _key?: string;
  year?: string;
  text?: string;
  image?: ImageValue;
};

type ContactBar = {
  label?: string;
  email?: string;
  website?: string;
};

type SectionValue = {
  _key?: string;
  _type?: string;
  title?: string;
  titleLines?: string[];
  highlight?: string;
  intro?: string;
  image?: ImageValue;
  offices?: OfficeValue[];
  contactBar?: ContactBar;
  items?: HistoryItem[];
  backgroundColor?: string;
};

type SanityWhereWeWorkSectionsProps = {
  sections?: SectionValue[] | null;
};

const officeDetailIcons = {
  address: FaMapMarkerAlt,
  mailbox: FaEnvelope,
  phone: FaPhoneAlt,
} as const;

const fallbackSections: SectionValue[] = [
  {
    _key: "fallback-where-we-work-hero",
    _type: "whereWeWorkHero",
    titleLines: [whereWeWorkHero.title.primary, whereWeWorkHero.title.highlight],
    highlight: whereWeWorkHero.title.highlight,
    image: whereWeWorkHero.image,
  },
  {
    _key: "fallback-where-we-work-offices",
    _type: "whereWeWorkOffices",
    title: whereWeWorkOffices.title,
    intro: whereWeWorkOffices.intro,
    offices: whereWeWorkOffices.offices.map((office) => ({ ...office })),
    contactBar: { ...whereWeWorkOffices.contactBar },
  },
  {
    _key: "fallback-where-we-work-history",
    _type: "whereWeWorkHistory",
    title: whereWeWorkHistory.title,
    items: whereWeWorkHistory.items.map((item) => ({ ...item })),
  },
  {
    _key: "fallback-contact-band",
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

function WhereWeWorkHeroBlock({ section }: { section: SectionValue }) {
  const titleLines = section.titleLines?.length
    ? section.titleLines
    : [whereWeWorkHero.title.primary, whereWeWorkHero.title.highlight];
  const image = section.image || whereWeWorkHero.image;

  return (
    <section
      className="relative min-h-[520px] overflow-hidden text-white lg:min-h-[calc(100svh-70px)]"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      {imageSrc(image) ? (
        <div className="absolute right-0 top-12 z-0 flex w-full justify-center px-5 sm:px-6 lg:right-[4vw] lg:top-[7vh] lg:w-[58vw] lg:px-0 xl:right-[6vw] xl:w-[56vw]">
          <Image
            alt={imageAlt(image)}
            className="h-auto w-full max-w-[520px] lg:max-w-[760px] xl:max-w-[820px]"
            height={imageSize(image, 780).height}
            priority
            src={imageSrc(image)}
            width={imageSize(image, 1096).width}
          />
        </div>
      ) : null}

      <div className="relative z-10 mx-auto flex min-h-[520px] w-full max-w-7xl items-end px-5 pb-10 pt-[360px] sm:px-6 sm:pb-12 sm:pt-[420px] lg:min-h-[calc(100svh-70px)] lg:px-8 lg:pb-[8vh] lg:pt-0">
        <h1 className="font-block-random-2 text-5xl leading-none tracking-normal sm:text-6xl md:text-7xl lg:text-[6.5rem] xl:text-[7.5rem] 2xl:text-[8.25rem]">
          {titleLines.map((line, index) => (
            <span
              className="mt-4 block first:mt-0 lg:mt-5"
              key={`${line}-${index}`}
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

function OfficesBlock({ section }: { section: SectionValue }) {
  const offices = section.offices?.length
    ? [...section.offices].sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0))
    : fallbackSections[1].offices || [];
  const contactBar = section.contactBar || whereWeWorkOffices.contactBar;

  return (
    <section
      className="px-5 py-14 text-white sm:px-6 sm:py-16 lg:px-8"
      style={{ backgroundColor: brandColors.lightGreen }}
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-3xl">
          <h2 className="font-block text-3xl leading-none tracking-normal sm:text-4xl">
            {section.title || whereWeWorkOffices.title}
          </h2>
          <p className="font-childfund-sans mt-5 whitespace-pre-line text-sm leading-6 sm:text-base">
            {section.intro || whereWeWorkOffices.intro}
          </p>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:gap-x-16 lg:gap-y-14">
          {offices.map((office) => (
            <article
              className="font-childfund-sans rounded-[28px] p-5 sm:p-6"
              key={office._id || office._key || office.name}
              style={{ backgroundColor: brandColors.darkGreen }}
            >
              {imageSrc(office.image) ? (
                <Image
                  alt={imageAlt(office.image)}
                  className="aspect-[570/420] w-full rounded-[20px] object-cover"
                  height={imageSize(office.image, 420).height}
                  src={imageSrc(office.image)}
                  width={imageSize(office.image, 570).width}
                />
              ) : null}

              <h3 className="mt-5 text-lg font-bold leading-tight">
                {office.name}
              </h3>

              <div className="mt-4 space-y-2 text-xs leading-snug sm:text-sm">
                {(
                  [
                    ["address", office.address],
                    ["mailbox", office.mailbox],
                    ["phone", office.phone],
                  ] as const
                ).map(([type, value]) => {
                  if (!value) {
                    return null;
                  }

                  const Icon = officeDetailIcons[type];

                  return (
                    <p className="flex gap-3" key={type}>
                      <Icon
                        aria-hidden="true"
                        className="mt-0.5 size-3.5 shrink-0 text-white"
                      />
                      <span>{value}</span>
                    </p>
                  );
                })}
              </div>
            </article>
          ))}
        </div>

        <div
          className="font-childfund-sans mt-12 flex flex-col gap-4 rounded-full px-6 py-5 text-sm font-bold sm:flex-row sm:items-center sm:justify-between sm:px-9"
          style={{
            backgroundColor: brandColors.neonGreen,
            color: brandColors.darkGreen,
          }}
        >
          <p>{contactBar.label}</p>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            {contactBar.email ? (
              <a
                className="flex items-center gap-3 hover:underline"
                href={`mailto:${contactBar.email}`}
              >
                <FaEnvelope aria-hidden="true" className="size-4 shrink-0" />
                {contactBar.email}
              </a>
            ) : null}
            {contactBar.website ? (
              <a
                className="flex items-center gap-3 hover:underline"
                href={`https://${contactBar.website.replace(/^https?:\/\//, "")}`}
              >
                <FaGlobe aria-hidden="true" className="size-4 shrink-0" />
                {contactBar.website}
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

function HistoryBlock({ section }: { section: SectionValue }) {
  const items = section.items?.length
    ? section.items
    : fallbackSections[2].items || [];

  return (
    <section
      className="px-5 py-16 text-white sm:px-6 sm:py-20 lg:px-8"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div className="mx-auto w-full max-w-6xl">
        <h2
          className="text-center font-block text-3xl leading-none tracking-normal sm:text-4xl"
          style={{ color: brandColors.neonGreen }}
        >
          {section.title || whereWeWorkHistory.title}
        </h2>

        <div className="relative mt-14 space-y-12 lg:mt-20 lg:space-y-0">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-4 top-0 w-1 lg:left-1/2 lg:-translate-x-1/2"
            style={{ backgroundColor: brandColors.neonGreen }}
          />

          {items.map((item, index) => {
            const imageOnLeft = index % 2 === 0;

            return (
              <article
                className="relative grid gap-6 pl-12 lg:grid-cols-[1fr_96px_1fr] lg:items-center lg:gap-0 lg:pl-0"
                key={item._key || item.year}
              >
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-2 size-9 rounded-full lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2"
                  style={{ backgroundColor: brandColors.neonGreen }}
                />

                <div
                  className={
                    imageOnLeft
                      ? "lg:col-start-1 lg:pr-12"
                      : "lg:col-start-3 lg:pl-12"
                  }
                >
                  {imageSrc(item.image) ? (
                    <Image
                      alt={imageAlt(item.image)}
                      className="aspect-[650/382] w-full rounded-[18px] object-cover shadow-lg shadow-black/20"
                      height={imageSize(item.image, 382).height}
                      src={imageSrc(item.image)}
                      width={imageSize(item.image, 650).width}
                    />
                  ) : null}
                </div>

                <div
                  className={
                    imageOnLeft
                      ? "lg:col-start-3 lg:pl-12 lg:text-left"
                      : "lg:col-start-1 lg:row-start-1 lg:pr-12 lg:text-right"
                  }
                >
                  <p className="font-block-random-2 text-5xl leading-none tracking-normal sm:text-6xl">
                    {item.year}
                  </p>
                  <p
                    className={
                      imageOnLeft
                        ? "font-childfund-sans mt-3 max-w-md whitespace-pre-line text-base font-semibold leading-snug"
                        : "font-childfund-sans mt-3 max-w-md whitespace-pre-line text-base font-semibold leading-snug lg:ml-auto"
                    }
                  >
                    {item.text}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function SanityWhereWeWorkSections({
  sections,
}: SanityWhereWeWorkSectionsProps) {
  const pageSections = sections?.length ? sections : fallbackSections;

  return (
    <>
      {pageSections.map((section) => {
        switch (section._type) {
          case "whereWeWorkHero":
            return <WhereWeWorkHeroBlock key={section._key} section={section} />;
          case "whereWeWorkOffices":
            return <OfficesBlock key={section._key} section={section} />;
          case "whereWeWorkHistory":
            return <HistoryBlock key={section._key} section={section} />;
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
