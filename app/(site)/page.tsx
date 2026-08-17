import type { Metadata } from "next";
import { SanityHomepageSections } from "../components/sanity/SanityHomepageSections";
import { buildSanityMetadata } from "../components/sanity/metadata";
import { client } from "../../sanity/lib/client";
import { HOME_PAGE_QUERY } from "../../sanity/lib/queries";

export const dynamic = "force-dynamic";

async function getHomePage() {
  try {
    return await client.withConfig({ useCdn: false }).fetch(HOME_PAGE_QUERY);
  } catch (error) {
    console.error("Failed to load Sanity homepage", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const page = await getHomePage();

  return buildSanityMetadata({
    page,
    fallbackTitle: "ChildFund Cambodia",
    fallbackDescription:
      "ChildFund Cambodia works with communities and partners to help children and young people realise their rights.",
  });
}

export default async function Home() {
  const page = await getHomePage();

  return <SanityHomepageSections sections={page?.sections} />;
}
