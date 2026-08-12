import type { Metadata } from "next";
import { SanityHomepageSections } from "../../components/sanity/SanityHomepageSections";
import { client } from "../../../sanity/lib/client";
import { HOME_PAGE_QUERY } from "../../../sanity/lib/queries";

export const metadata: Metadata = {
  title: "Sanity Homepage | ChildFund Cambodia",
  description: "Sanity-powered homepage comparison for ChildFund Cambodia.",
};

export default async function SanityHomepage() {
  const page = await client.withConfig({ useCdn: false }).fetch(HOME_PAGE_QUERY);

  return <SanityHomepageSections sections={page?.sections} />;
}
