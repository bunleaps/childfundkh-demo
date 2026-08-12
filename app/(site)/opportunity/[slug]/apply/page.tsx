import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OpportunityApplicationSection } from "../../../../components/opportunity/OpportunityApplicationSection";
import { opportunityPage } from "../../../../data/site";

export function generateStaticParams() {
  return opportunityPage.jobs.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/opportunity/[slug]/apply">): Promise<Metadata> {
  const { slug } = await params;
  const job = opportunityPage.jobs.find((item) => item.slug === slug);

  return {
    title: job
      ? `Apply: ${job.title} | ChildFund Cambodia`
      : opportunityPage.metadata.title,
  };
}

export default async function OpportunityApplicationPage({
  params,
}: PageProps<"/opportunity/[slug]/apply">) {
  const { slug } = await params;
  const job = opportunityPage.jobs.find((item) => item.slug === slug);

  if (!job) {
    notFound();
  }

  return <OpportunityApplicationSection job={job} />;
}
