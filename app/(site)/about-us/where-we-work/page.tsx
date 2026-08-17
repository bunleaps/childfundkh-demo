import type { Metadata } from "next";
import { SanityWhereWeWorkSections } from "../../../components/sanity/SanityWhereWeWorkSections";
import { buildSanityMetadata } from "../../../components/sanity/metadata";
import { client } from "../../../../sanity/lib/client";
import { WHERE_WE_WORK_PAGE_QUERY } from "../../../../sanity/lib/queries";

export const dynamic = "force-dynamic";

async function getWhereWeWorkPage() {
  try {
    return await client
      .withConfig({ useCdn: false })
      .fetch(WHERE_WE_WORK_PAGE_QUERY);
  } catch (error) {
    console.error("Failed to load Sanity Where We Work page", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const page = await getWhereWeWorkPage();

  return buildSanityMetadata({
    page,
    fallbackTitle: "Where We Work | ChildFund Cambodia",
    fallbackDescription:
      "Learn about ChildFund Cambodia's offices and history across Cambodia.",
  });
}

export default async function WhereWeWork() {
  const page = await getWhereWeWorkPage();

  return <SanityWhereWeWorkSections sections={page?.sections} />;
}
