import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OpportunityJobDetail } from "../../../components/opportunity/OpportunityJobDetail";
import { opportunityPage } from "../../../data/site";

export function generateStaticParams() {
  return opportunityPage.jobs.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/opportunity/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const job = opportunityPage.jobs.find((item) => item.slug === slug);

  return {
    title: job
      ? `${job.title} | ChildFund Cambodia`
      : opportunityPage.metadata.title,
  };
}

export default async function OpportunityJobPage({
  params,
}: PageProps<"/opportunity/[slug]">) {
  const { slug } = await params;
  const job = opportunityPage.jobs.find((item) => item.slug === slug);

  if (!job) {
    notFound();
  }

  return <OpportunityJobDetail job={job} />;
}
