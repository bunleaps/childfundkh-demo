import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OpportunityApplicationSection } from "../../../../components/opportunity/OpportunityApplicationSection";
import { normalizeSanityJob } from "../../../../components/opportunity/sanityJob";
import { opportunityPage } from "../../../../data/site";
import { client } from "../../../../../sanity/lib/client";
import { JOB_BY_SLUG_QUERY, JOB_SLUGS_QUERY } from "../../../../../sanity/lib/queries";

export const dynamic = "force-dynamic";

type JobSlug = {
  slug?: string;
};

async function getSanityJob(slug: string) {
  return client.withConfig({ useCdn: false }).fetch(JOB_BY_SLUG_QUERY, {
    slug,
  });
}

export async function generateStaticParams() {
  const sanitySlugs = await client
    .withConfig({ useCdn: false })
    .fetch<JobSlug[]>(JOB_SLUGS_QUERY);
  const slugs = new Set([
    ...opportunityPage.jobs.map((job) => job.slug),
    ...sanitySlugs.map((job) => job.slug).filter(Boolean),
  ]);

  return Array.from(slugs).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/opportunity/[slug]/apply">): Promise<Metadata> {
  const { slug } = await params;
  const sanityJob = await getSanityJob(slug);
  const normalizedJob = sanityJob ? normalizeSanityJob(sanityJob) : null;
  const staticJob = opportunityPage.jobs.find((item) => item.slug === slug);

  return {
    title: normalizedJob
      ? `Apply: ${normalizedJob.title} | ChildFund Cambodia`
      : staticJob
      ? `Apply: ${staticJob.title} | ChildFund Cambodia`
      : opportunityPage.metadata.title,
  };
}

export default async function OpportunityApplicationPage({
  params,
}: PageProps<"/opportunity/[slug]/apply">) {
  const { slug } = await params;
  const sanityJob = await getSanityJob(slug);
  const normalizedJob = sanityJob ? normalizeSanityJob(sanityJob) : null;

  if (normalizedJob) {
    return <OpportunityApplicationSection job={normalizedJob} />;
  }

  const job = opportunityPage.jobs.find((item) => item.slug === slug);

  if (!job) {
    notFound();
  }

  return <OpportunityApplicationSection job={job} />;
}
