import Image from "next/image";
import { FaEnvelope, FaGlobe, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import { brandColors, whereWeWorkOffices } from "../../data/site";

const officeDetailIcons = {
  address: FaMapMarkerAlt,
  mailbox: FaEnvelope,
  phone: FaPhoneAlt,
} as const;

export function OurOfficesSection() {
  return (
    <section
      className="px-5 py-14 text-white sm:px-6 sm:py-16 lg:px-8"
      style={{ backgroundColor: brandColors.lightGreen }}
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-3xl">
          <h2 className="font-block text-3xl leading-none tracking-normal sm:text-4xl">
            {whereWeWorkOffices.title}
          </h2>
          <p className="font-childfund-sans mt-5 text-sm leading-6 sm:text-base">
            {whereWeWorkOffices.intro}
          </p>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:gap-x-16 lg:gap-y-14">
          {whereWeWorkOffices.offices.map((office) => (
            <article
              className="font-childfund-sans rounded-[28px] p-5 sm:p-6"
              key={office.name}
              style={{ backgroundColor: brandColors.darkGreen }}
            >
              <Image
                alt={office.image.alt}
                className="aspect-[570/420] w-full rounded-[20px] object-cover"
                height={office.image.height}
                src={office.image.src}
                width={office.image.width}
              />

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
          <p>{whereWeWorkOffices.contactBar.label}</p>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <a
              className="flex items-center gap-3 hover:underline"
              href={`mailto:${whereWeWorkOffices.contactBar.email}`}
            >
              <FaEnvelope aria-hidden="true" className="size-4 shrink-0" />
              {whereWeWorkOffices.contactBar.email}
            </a>
            <a
              className="flex items-center gap-3 hover:underline"
              href={`https://${whereWeWorkOffices.contactBar.website}`}
            >
              <FaGlobe aria-hidden="true" className="size-4 shrink-0" />
              {whereWeWorkOffices.contactBar.website}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
