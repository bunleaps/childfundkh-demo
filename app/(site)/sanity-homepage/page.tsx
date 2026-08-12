import type { Metadata } from "next";
import { SanityHomepageSections } from "../../components/sanity/SanityHomepageSections";
import { client } from "../../../sanity/lib/client";
import { HOME_PAGE_QUERY } from "../../../sanity/lib/queries";

export const metadata: Metadata = {
  title: "Sanity Homepage | ChildFund Cambodia",
  description: "Sanity-powered homepage comparison for ChildFund Cambodia.",
};

export const dynamic = "force-dynamic";

async function getHomePage() {
  try {
    return await client.withConfig({ useCdn: false }).fetch(HOME_PAGE_QUERY);
  } catch (error) {
    console.error("Failed to load Sanity homepage comparison", error);
    return null;
  }
}

export default async function SanityHomepage() {
  const page = await getHomePage();

  return <SanityHomepageSections sections={page?.sections} />;
}
