import Link from "next/link";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaYoutube,
} from "react-icons/fa";
import { MdAccessTime, MdEmail } from "react-icons/md";
import { brandColors, contactPage } from "../../data/site";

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

export function ContactFormSection() {
  return (
    <section className="bg-[#FFF1E2] px-5 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <div>
          <h2
            className="font-block text-4xl uppercase leading-none tracking-normal sm:text-5xl"
            style={{ color: brandColors.darkGreen }}
          >
            {contactPage.getInTouch.title}
          </h2>
          <p
            className="mt-6 max-w-sm text-lg font-semibold leading-tight"
            style={{ color: brandColors.darkGreen }}
          >
            {contactPage.getInTouch.intro}
          </p>

          <div
            className="mt-9 rounded-[22px] px-7 py-8 text-white sm:px-10 sm:py-10"
            style={{ backgroundColor: brandColors.darkGreen }}
          >
            <div className="grid gap-8 sm:grid-cols-2">
              {contactPage.getInTouch.details.map((item) => {
                const Icon = detailIcons[item.type];

                return (
                  <Link
                    className="flex gap-4 text-sm leading-tight transition hover:opacity-80"
                    href={item.href}
                    key={item.label}
                  >
                    <Icon
                      aria-hidden="true"
                      className="mt-1 size-6 shrink-0 text-white"
                    />
                    <span>
                      <strong className="block font-bold">{item.label}</strong>
                      <span className="mt-1 block">{item.value}</span>
                    </span>
                  </Link>
                );
              })}
            </div>

            <div className="mt-10 flex items-center justify-center gap-3 text-sm font-bold">
              <span>Follow Us:</span>
              {contactPage.getInTouch.socials.map((social) => {
                const Icon = socialIcons[social.type];

                return (
                  <Link
                    aria-label={social.label}
                    className="flex size-5 items-center justify-center rounded bg-white transition hover:opacity-80"
                    href={social.href}
                    key={social.label}
                    style={{ color: brandColors.darkGreen }}
                  >
                    <Icon aria-hidden="true" className="size-3" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        <form
          id={contactPage.form.id}
          action={contactPage.form.action}
          className="grid gap-5"
          encType="text/plain"
          method="post"
          aria-label="Contact form"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            {contactPage.form.fields.map((field) => (
              <label
                className="text-sm font-semibold"
                htmlFor={field.id}
                key={field.id}
                style={{ color: brandColors.darkGreen }}
              >
                {field.label}
                <input
                  className="mt-2 h-12 w-full rounded-full border-0 bg-white px-5 text-base text-slate-950 outline-none ring-2 ring-transparent transition focus:ring-[#CFFE18]"
                  id={field.id}
                  name={field.id}
                  type={field.type}
                />
              </label>
            ))}
          </div>

          <label
            className="text-sm font-semibold"
            htmlFor={contactPage.form.address.id}
            style={{ color: brandColors.darkGreen }}
          >
            {contactPage.form.address.label}
            <input
              className="mt-2 h-12 w-full rounded-full border-0 bg-white px-5 text-base text-slate-950 outline-none ring-2 ring-transparent transition focus:ring-[#CFFE18]"
              id={contactPage.form.address.id}
              name={contactPage.form.address.id}
              type={contactPage.form.address.type}
            />
          </label>

          <label
            className="text-sm font-semibold"
            htmlFor={contactPage.form.message.id}
            style={{ color: brandColors.darkGreen }}
          >
            {contactPage.form.message.label}
            <textarea
              className="mt-2 min-h-32 w-full resize-y rounded-[24px] border-0 bg-white px-5 py-4 text-base text-slate-950 outline-none ring-2 ring-transparent transition focus:ring-[#CFFE18]"
              id={contactPage.form.message.id}
              name={contactPage.form.message.id}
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
            {contactPage.form.submitLabel}
          </button>
        </form>
      </div>
    </section>
  );
}
