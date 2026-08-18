import Link from "next/link";
import { FaCalendarAlt, FaMapMarkerAlt, FaUsers } from "react-icons/fa";
import { brandColors, opportunityPage } from "../../data/site";

export type SanityOpportunityJob = {
  _id?: string;
  slug?: string;
  title?: string;
  location?: string;
  position?: string;
  deadline?: string;
  applyLabel?: string;
};

type OpportunityJobCard = {
  id: string;
  slug: string;
  title: string;
  location: string;
  position: string;
  deadline: string;
};

function formatDate(value?: string) {
  if (!value) {
    return "";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function fallbackJobs(): OpportunityJobCard[] {
  return opportunityPage.jobs.map((job) => ({
    id: job.slug,
    slug: job.slug,
    title: job.title,
    location: job.location,
    position: job.position,
    deadline: job.deadline,
  }));
}

function normalizeJobs(jobs?: SanityOpportunityJob[]): OpportunityJobCard[] {
  if (!jobs?.length) {
    return fallbackJobs();
  }

  const normalized = jobs
    .map((job) => {
      if (!job.slug || !job.title) {
        return null;
      }

      return {
        id: job._id || job.slug,
        slug: job.slug,
        title: job.title,
        location: job.location || "Cambodia",
        position: job.position || job.applyLabel || "Open role",
        deadline: formatDate(job.deadline) || "Open until filled",
      };
    })
    .filter((job): job is OpportunityJobCard => Boolean(job));

  return normalized.length ? normalized : fallbackJobs();
}

export function OpportunityOpeningsSection({
  jobs,
}: {
  jobs?: SanityOpportunityJob[];
}) {
  const displayJobs = normalizeJobs(jobs);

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
            {displayJobs.map((job) => (
              <article
                className="grid gap-5 py-5 md:grid-cols-[1.5fr_0.55fr_0.8fr] md:items-center"
                key={job.id}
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
