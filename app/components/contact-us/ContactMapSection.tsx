import { brandColors, contactPage } from "../../data/site";

export function ContactMapSection() {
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
          src={contactPage.map.src}
          title={contactPage.map.title}
        />
      </div>
    </section>
  );
}
