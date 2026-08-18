import Link from "next/link";
import { FaChevronLeft } from "react-icons/fa";
import { brandColors } from "../../data/site";

type OpportunityJob = {
  slug: string;
  title: string;
  description: readonly string[];
  scope: readonly string[];
  criteria: readonly string[];
  jobDescriptionFileUrl?: string;
  applyLabel: string;
};

type OpportunityJobDetailProps = {
  job: OpportunityJob;
};

export function OpportunityJobDetail({ job }: OpportunityJobDetailProps) {
  return (
    <section
      className="px-5 py-10 sm:px-6 lg:px-8 lg:py-14"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-[16px] bg-[#FDF0E3] text-[#0B3D25]">
        <div className="px-7 py-8 sm:px-10 lg:px-14 lg:py-12">
          <Link
            className="inline-flex items-center gap-2 text-sm font-semibold transition hover:opacity-75"
            href="/opportunity"
          >
            <FaChevronLeft aria-hidden="true" className="size-3" />
            Job Openings
          </Link>

          <h1 className="mt-6 border-b border-[#0B3D25]/25 pb-5 text-xl font-extrabold leading-tight sm:text-2xl">
            {job.title}
          </h1>

          <div className="mt-7 space-y-5 text-sm leading-relaxed sm:text-base">
            {job.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 grid gap-8 text-sm leading-relaxed sm:text-base lg:grid-cols-2">
            {job.scope.length ? (
              <section>
                <h2 className="font-bold">Consultant Outputs</h2>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  {job.scope.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ) : null}

            {job.criteria.length ? (
              <section>
                <h2 className="font-bold">Selection Criteria</h2>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  {job.criteria.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>

          {job.jobDescriptionFileUrl ? (
            <a
              className="mt-8 inline-flex min-h-10 items-center justify-center rounded-full px-6 py-2 text-sm font-extrabold uppercase text-white transition hover:brightness-110"
              href={job.jobDescriptionFileUrl}
              rel="noopener noreferrer"
              target="_blank"
              style={{ backgroundColor: brandColors.darkGreen }}
            >
              Download job description
            </a>
          ) : null}
        </div>

        <Link
          className="block px-6 py-5 text-center text-sm font-extrabold uppercase transition hover:brightness-110"
          href={`/opportunity/${job.slug}/apply`}
          style={{
            backgroundColor: brandColors.lightGreen,
            color: brandColors.darkGreen,
          }}
        >
          {job.applyLabel}
        </Link>
      </div>
    </section>
  );
}
