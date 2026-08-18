import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OpportunityJobDetail } from "../../../components/opportunity/OpportunityJobDetail";
import { normalizeSanityJob } from "../../../components/opportunity/sanityJob";
import { buildSanityMetadata } from "../../../components/sanity/metadata";
import { opportunityPage } from "../../../data/site";
import { client } from "../../../../sanity/lib/client";
import { JOB_BY_SLUG_QUERY, JOB_SLUGS_QUERY } from "../../../../sanity/lib/queries";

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
}: PageProps<"/opportunity/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const sanityJob = await getSanityJob(slug);
  const staticJob = opportunityPage.jobs.find((item) => item.slug === slug);

  if (sanityJob) {
    return buildSanityMetadata({
      fallbackTitle: `${sanityJob.title || "Opportunity"} | ChildFund Cambodia`,
      fallbackDescription: sanityJob.position || "",
      page: sanityJob,
    });
  }

  return {
    title: staticJob
      ? `${staticJob.title} | ChildFund Cambodia`
      : opportunityPage.metadata.title,
  };
}

export default async function OpportunityJobPage({
  params,
}: PageProps<"/opportunity/[slug]">) {
  const { slug } = await params;
  const sanityJob = await getSanityJob(slug);
  const normalizedJob = sanityJob ? normalizeSanityJob(sanityJob) : null;

  if (normalizedJob) {
    return <OpportunityJobDetail job={normalizedJob} />;
  }

  const job = opportunityPage.jobs.find((item) => item.slug === slug);

  if (!job) {
    notFound();
  }

  return <OpportunityJobDetail job={job} />;
}
