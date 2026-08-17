import type { Metadata } from "next";
import { SanityWhatWeDoSections } from "../../components/sanity/SanityWhatWeDoSections";
import { buildSanityMetadata } from "../../components/sanity/metadata";
import { client } from "../../../sanity/lib/client";
import { WHAT_WE_DO_PAGE_QUERY } from "../../../sanity/lib/queries";

export const dynamic = "force-dynamic";

async function getWhatWeDoPage() {
  try {
    return await client.withConfig({ useCdn: false }).fetch(WHAT_WE_DO_PAGE_QUERY);
  } catch (error) {
    console.error("Failed to load Sanity What We Do page", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const page = await getWhatWeDoPage();

  return buildSanityMetadata({
    page,
    fallbackTitle: "What We Do | ChildFund Cambodia",
    fallbackDescription:
      "Explore ChildFund Cambodia's work across education, disaster risk reduction, health, child protection, and social emotional learning.",
  });
}

export default async function SanityWhatWeDoPage() {
  const page = await getWhatWeDoPage();

  return <SanityWhatWeDoSections sections={page?.sections} />;
}
