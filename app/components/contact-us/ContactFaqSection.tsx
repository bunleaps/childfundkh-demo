import { FaChevronDown } from "react-icons/fa";
import { brandColors, contactPage } from "../../data/site";

export function ContactFaqSection() {
  return (
    <section
      className="px-5 py-14 sm:px-6 lg:px-8"
      style={{ backgroundColor: brandColors.neonGreen }}
    >
      <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-4">
          {contactPage.faqs.items.map((item, index) => (
            <details
              className="group rounded-[20px] bg-white px-6 py-4"
              key={item.question}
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
                className="mt-3 max-w-3xl text-sm leading-snug sm:text-base"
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
            {contactPage.faqs.title[0]}
            <span className="block">{contactPage.faqs.title[1]}</span>
          </h2>
          <p className="mt-7 text-xl font-semibold leading-tight sm:text-2xl">
            {contactPage.faqs.intro}
          </p>
        </div>
      </div>
    </section>
  );
}
