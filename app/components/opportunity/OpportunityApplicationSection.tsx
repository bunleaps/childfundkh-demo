import Link from "next/link";
import { FaEye } from "react-icons/fa";
import { brandColors, opportunityPage } from "../../data/site";

type OpportunityJob = {
  slug: string;
  title: string;
  location: string;
  position: string;
  deadline: string;
  employmentType?: string;
};

type OpportunityApplicationSectionProps = {
  job: OpportunityJob;
};

export function OpportunityApplicationSection({
  job,
}: OpportunityApplicationSectionProps) {
  return (
    <section
      className="px-5 py-10 sm:px-6 lg:px-8 lg:py-14"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-[1fr_0.45fr] lg:items-start">
        <form
          aria-label={`Application form for ${job.title}`}
          className="rounded-[16px] bg-[#FDF0E3] px-6 py-7 text-[#0B3D25] sm:px-9 sm:py-10"
        >
          <h1 className="max-w-2xl text-xl font-extrabold leading-tight sm:text-2xl">
            {job.title}
          </h1>

          <div className="mt-8 space-y-8">
            {opportunityPage.application.sections.map((section) => (
              <fieldset
                className="border-t border-[#0B3D25]/35 pt-6"
                key={section.title}
              >
                <legend className="sr-only">{section.title}</legend>
                <div className="grid gap-5 sm:grid-cols-2">
                  {section.fields.map((field) => (
                    <label
                      className={
                        field.width === "full"
                          ? "block text-sm font-medium sm:col-span-2"
                          : "block text-sm font-medium"
                      }
                      htmlFor={field.id}
                      key={field.id}
                    >
                      {field.label}
                      <input
                        className="mt-2 h-11 w-full rounded-full border border-[#0B3D25]/40 bg-white px-4 text-base outline-none transition focus:border-[#009541] focus:ring-2 focus:ring-[#CFFE18]"
                        id={field.id}
                        name={field.id}
                        type={field.type}
                      />
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>

          <button
            className="mx-auto mt-9 flex h-11 items-center justify-center rounded-full px-8 text-sm font-extrabold uppercase text-white transition hover:brightness-110"
            style={{ backgroundColor: brandColors.lightGreen }}
            type="submit"
          >
            {opportunityPage.application.submitLabel}
          </button>
        </form>

        <aside className="rounded-[16px] bg-[#FDF0E3] px-6 py-7 text-[#0B3D25] lg:sticky lg:top-24">
          <Link
            className="inline-flex h-9 items-center justify-center gap-2 rounded-full px-5 text-sm font-bold text-white transition hover:brightness-110"
            href={`/opportunity/${job.slug}`}
            style={{ backgroundColor: brandColors.lightGreen }}
          >
            <FaEye aria-hidden="true" className="size-4" />
            {opportunityPage.application.sidebarCta}
          </Link>

          <dl className="mt-7 space-y-4 border-t border-[#0B3D25]/35 pt-5 text-sm">
            <div>
              <dt className="font-bold">Job Location</dt>
              <dd className="mt-1">{job.location}</dd>
            </div>
            <div>
              <dt className="font-bold">Position</dt>
              <dd className="mt-1">{job.position}</dd>
            </div>
            <div>
              <dt className="font-bold">Employment Type</dt>
              <dd className="mt-1">{job.employmentType || "Consultant"}</dd>
            </div>
            <div>
              <dt className="font-bold">Application Deadline</dt>
              <dd className="mt-1">{job.deadline}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
