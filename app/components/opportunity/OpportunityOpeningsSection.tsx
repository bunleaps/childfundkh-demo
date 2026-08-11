import Link from "next/link";
import { FaCalendarAlt, FaMapMarkerAlt, FaUsers } from "react-icons/fa";
import { brandColors, opportunityPage } from "../../data/site";

export function OpportunityOpeningsSection() {
  return (
    <section
      className="px-5 py-12 text-white sm:px-6 lg:px-8"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-block text-4xl uppercase leading-none tracking-normal">
            {opportunityPage.intro.title}
          </h2>
          <p className="mt-3 text-base leading-snug sm:text-lg">
            {opportunityPage.intro.text}
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-[18px] bg-white px-5 py-6 text-[#0B3D25] sm:px-8">
          <div className="hidden border-b border-[#0B3D25]/25 pb-4 text-sm font-semibold md:grid md:grid-cols-[1.5fr_0.55fr_0.8fr]">
            <span>Job Title</span>
            <span>Location</span>
            <span>Position</span>
          </div>

          <div className="divide-y divide-[#0B3D25]/15 md:divide-y-0">
            {opportunityPage.jobs.map((job) => (
              <article
                className="grid gap-5 py-5 md:grid-cols-[1.5fr_0.55fr_0.8fr] md:items-center"
                key={job.slug}
              >
                <div>
                  <Link
                    className="text-base font-bold leading-tight text-[#166BD8] transition hover:opacity-75"
                    href={`/opportunity/${job.slug}`}
                  >
                    {job.title}
                  </Link>
                  <div className="mt-3 flex items-center gap-2 text-sm">
                    <FaCalendarAlt aria-hidden="true" className="size-3.5" />
                    {job.deadline}
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm font-semibold">
                  <FaMapMarkerAlt aria-hidden="true" className="size-4" />
                  {job.location}
                </div>

                <div className="flex items-center gap-3 text-sm font-semibold">
                  <FaUsers aria-hidden="true" className="size-4" />
                  {job.position}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
