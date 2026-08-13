import Link from "next/link";
import {
  FaChevronDown,
  FaFacebookF,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaYoutube,
} from "react-icons/fa";
import { MdAccessTime, MdEmail } from "react-icons/md";
import { ContactSection } from "../ContactSection";
import { brandColors, contactPage } from "../../data/site";

type DetailType = "email" | "hours" | "location" | "phone";
type SocialType = "facebook" | "linkedin" | "youtube";
type FieldType = "email" | "tel" | "text";

type ContactDetail = {
  _key?: string;
  label?: string;
  value?: string;
  href?: string;
  type?: DetailType;
};

type SocialLink = {
  _key?: string;
  label?: string;
  href?: string;
  type?: SocialType;
};

type FormField = {
  _key?: string;
  label?: string;
  id?: string;
  type?: FieldType;
};

type ContactFormValue = {
  id?: string;
  action?: string;
  fields?: FormField[];
  addressField?: FormField;
  messageField?: Omit<FormField, "type">;
  submitLabel?: string;
};

type FaqValue = {
  _key?: string;
  _id?: string;
  question?: string;
  answer?: string;
  sortOrder?: number;
};

type SectionValue = {
  _key?: string;
  _type?: string;
  title?: string;
  titleLines?: string[];
  highlight?: string;
  intro?: string;
  details?: ContactDetail[];
  socials?: SocialLink[];
  form?: ContactFormValue;
  src?: string;
  backgroundColor?: string;
  faqs?: FaqValue[];
  items?: FaqValue[];
};

type SanityContactSectionsProps = {
  sections?: SectionValue[] | null;
};

const detailIcons = {
  email: MdEmail,
  hours: MdAccessTime,
  location: FaMapMarkerAlt,
  phone: FaPhoneAlt,
} as const;

const socialIcons = {
  facebook: FaFacebookF,
  linkedin: FaLinkedinIn,
  youtube: FaYoutube,
} as const;

const fallbackSections: SectionValue[] = [
  {
    _key: "fallback-contact-hero",
    _type: "contactHero",
    titleLines: [...contactPage.hero.title],
    highlight: contactPage.hero.title[1],
  },
  {
    _key: "fallback-contact-details-form",
    _type: "contactDetailsForm",
    title: contactPage.getInTouch.title,
    intro: contactPage.getInTouch.intro,
    details: contactPage.getInTouch.details.map((detail) => ({ ...detail })),
    socials: contactPage.getInTouch.socials.map((social) => ({ ...social })),
    form: {
      id: contactPage.form.id,
      action: contactPage.form.action,
      fields: contactPage.form.fields.map((field) => ({ ...field })),
      addressField: { ...contactPage.form.address },
      messageField: { ...contactPage.form.message },
      submitLabel: contactPage.form.submitLabel,
    },
  },
  {
    _key: "fallback-contact-map",
    _type: "contactMap",
    src: contactPage.map.src,
    title: contactPage.map.title,
  },
  {
    _key: "fallback-contact-faqs",
    _type: "contactFaqs",
    titleLines: [...contactPage.faqs.title],
    intro: contactPage.faqs.intro,
    items: contactPage.faqs.items.map((item) => ({ ...item })),
  },
  {
    _key: "fallback-contact-band",
    _type: "contactBand",
    backgroundColor: brandColors.darkGreen,
  },
];

function ContactHeroBlock({ section }: { section: SectionValue }) {
  const titleLines = section.titleLines?.length
    ? section.titleLines
    : [...contactPage.hero.title];

  return (
    <section
      className="relative isolate min-h-[430px] overflow-hidden px-5 text-white sm:px-6 lg:min-h-[520px] lg:px-8"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div
        aria-hidden="true"
        className="absolute -bottom-8 -left-28 z-0 h-[360px] w-[520px] rounded-r-full sm:h-[430px] sm:w-[660px] lg:-left-48 lg:h-[620px] lg:w-[900px]"
        style={{ backgroundColor: brandColors.lightGreen }}
      />

      <div className="relative z-10 mx-auto flex min-h-[430px] w-full max-w-7xl items-end justify-end pb-12 pt-24 lg:min-h-[520px] lg:pb-16">
        <h1 className="font-block-random-2 text-right text-6xl uppercase leading-none tracking-normal sm:text-7xl md:text-8xl lg:text-[8.5rem]">
          {titleLines.map((line, index) => (
            <span
              className="mt-5 block first:mt-0 lg:mt-7"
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

function ContactDetailsFormBlock({ section }: { section: SectionValue }) {
  const details = section.details?.length
    ? section.details
    : fallbackSections[1].details || [];
  const socials = section.socials?.length
    ? section.socials
    : fallbackSections[1].socials || [];
  const form = section.form || fallbackSections[1].form || {};
  const fields: FormField[] = form.fields?.length
    ? form.fields
    : contactPage.form.fields.map((field) => ({ ...field }));
  const addressField = form.addressField || { ...contactPage.form.address };
  const messageField = form.messageField || { ...contactPage.form.message };

  return (
    <section className="bg-[#FFF1E2] px-5 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <div>
          <h2
            className="font-block text-4xl uppercase leading-none tracking-normal sm:text-5xl"
            style={{ color: brandColors.darkGreen }}
          >
            {section.title || contactPage.getInTouch.title}
          </h2>
          <p
            className="mt-6 max-w-sm whitespace-pre-line text-lg font-semibold leading-tight"
            style={{ color: brandColors.darkGreen }}
          >
            {section.intro || contactPage.getInTouch.intro}
          </p>

          <div
            className="mt-9 rounded-[22px] px-7 py-8 text-white sm:px-10 sm:py-10"
            style={{ backgroundColor: brandColors.darkGreen }}
          >
            <div className="grid gap-8 sm:grid-cols-2">
              {details.map((item) => {
                const Icon = detailIcons[item.type || "email"];

                return (
                  <Link
                    className="flex gap-4 text-sm leading-tight transition hover:opacity-80"
                    href={item.href || "#"}
                    key={item._key || item.label}
                  >
                    <Icon
                      aria-hidden="true"
                      className="mt-1 size-6 shrink-0 text-white"
                    />
                    <span>
                      <strong className="block font-bold">{item.label}</strong>
                      <span className="mt-1 block whitespace-pre-line">
                        {item.value}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>

            {socials.length ? (
              <div className="mt-10 flex items-center justify-center gap-3 text-sm font-bold">
                <span>Follow Us:</span>
                {socials.map((social) => {
                  const Icon = socialIcons[social.type || "facebook"];

                  return (
                    <Link
                      aria-label={social.label || "Social link"}
                      className="flex size-5 items-center justify-center rounded bg-white transition hover:opacity-80"
                      href={social.href || "#"}
                      key={social._key || social.label}
                      style={{ color: brandColors.darkGreen }}
                    >
                      <Icon aria-hidden="true" className="size-3" />
                    </Link>
                  );
                })}
              </div>
            ) : null}
          </div>
        </div>

        <form
          id={form.id || contactPage.form.id}
          action={form.action || contactPage.form.action}
          aria-label="Contact form"
          className="grid gap-5"
          encType="text/plain"
          method="post"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            {fields.map((field) => (
              <label
                className="text-sm font-semibold"
                htmlFor={field.id}
                key={field._key || field.id}
                style={{ color: brandColors.darkGreen }}
              >
                {field.label}
                <input
                  className="mt-2 h-12 w-full rounded-full border-0 bg-white px-5 text-base text-slate-950 outline-none ring-2 ring-transparent transition focus:ring-[#CFFE18]"
                  id={field.id}
                  name={field.id}
                  type={field.type || "text"}
                />
              </label>
            ))}
          </div>

          <label
            className="text-sm font-semibold"
            htmlFor={addressField.id}
            style={{ color: brandColors.darkGreen }}
          >
            {addressField.label}
            <input
              className="mt-2 h-12 w-full rounded-full border-0 bg-white px-5 text-base text-slate-950 outline-none ring-2 ring-transparent transition focus:ring-[#CFFE18]"
              id={addressField.id}
              name={addressField.id}
              type={addressField.type || "text"}
            />
          </label>

          <label
            className="text-sm font-semibold"
            htmlFor={messageField.id}
            style={{ color: brandColors.darkGreen }}
          >
            {messageField.label}
            <textarea
              className="mt-2 min-h-32 w-full resize-y rounded-[24px] border-0 bg-white px-5 py-4 text-base text-slate-950 outline-none ring-2 ring-transparent transition focus:ring-[#CFFE18]"
              id={messageField.id}
              name={messageField.id}
            />
          </label>

          <button
            className="mt-1 h-14 rounded-full text-lg font-bold uppercase transition hover:brightness-110"
            style={{
              backgroundColor: brandColors.darkGreen,
              color: brandColors.neonGreen,
            }}
            type="submit"
          >
            {form.submitLabel || contactPage.form.submitLabel}
          </button>
        </form>
      </div>
    </section>
  );
}

function ContactMapBlock({ section }: { section: SectionValue }) {
  return (
    <section
      className="px-5 py-12 sm:px-6 lg:px-8"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div className="mx-auto w-full max-w-7xl">
        <iframe
          className="h-[300px] w-full rounded-[22px] border-0 sm:h-[360px] lg:h-[420px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src={section.src || contactPage.map.src}
          title={section.title || contactPage.map.title}
        />
      </div>
    </section>
  );
}

function ContactFaqsBlock({ section }: { section: SectionValue }) {
  const titleLines = section.titleLines?.length
    ? section.titleLines
    : [...contactPage.faqs.title];
  const faqs = section.faqs?.length
    ? [...section.faqs].sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0))
    : section.items?.length
      ? section.items
      : fallbackSections[3].items || [];

  return (
    <section
      className="px-5 py-14 sm:px-6 lg:px-8"
      style={{ backgroundColor: brandColors.neonGreen }}
    >
      <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-4">
          {faqs.map((item, index) => (
            <details
              className="group rounded-[20px] bg-white px-6 py-4"
              key={item._key || item._id || item.question}
              open={index === 0}
            >
              <summary
                className="flex cursor-pointer list-none items-center justify-between gap-5 text-base font-bold [&::-webkit-details-marker]:hidden"
                style={{ color: brandColors.darkGreen }}
              >
                {item.question}
                <span
                  className="flex size-8 shrink-0 items-center justify-center rounded-full text-white transition group-open:rotate-180"
                  style={{ backgroundColor: brandColors.darkGreen }}
                >
                  <FaChevronDown aria-hidden="true" className="size-3.5" />
                </span>
              </summary>
              <p
                className="mt-3 max-w-3xl whitespace-pre-line text-sm leading-snug sm:text-base"
                style={{ color: brandColors.darkGreen }}
              >
                {item.answer}
              </p>
            </details>
          ))}
        </div>

        <div
          className="mx-auto max-w-md text-center"
          style={{ color: brandColors.darkGreen }}
        >
          <h2 className="font-block text-4xl uppercase leading-none tracking-normal sm:text-5xl lg:text-6xl">
            {titleLines.map((line, index) => (
              <span className={index === 0 ? "" : "block"} key={line}>
                {line}
              </span>
            ))}
          </h2>
          <p className="mt-7 whitespace-pre-line text-xl font-semibold leading-tight sm:text-2xl">
            {section.intro || contactPage.faqs.intro}
          </p>
        </div>
      </div>
    </section>
  );
}

export function SanityContactSections({ sections }: SanityContactSectionsProps) {
  const pageSections = sections?.length ? sections : fallbackSections;

  return (
    <>
      {pageSections.map((section) => {
        switch (section._type) {
          case "contactHero":
            return <ContactHeroBlock key={section._key} section={section} />;
          case "contactDetailsForm":
            return (
              <ContactDetailsFormBlock key={section._key} section={section} />
            );
          case "contactMap":
            return <ContactMapBlock key={section._key} section={section} />;
          case "contactFaqs":
            return <ContactFaqsBlock key={section._key} section={section} />;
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
