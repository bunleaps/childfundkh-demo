import type { Metadata } from "next";
import { SanityContactSections } from "../../components/sanity/SanityContactSections";
import { client } from "../../../sanity/lib/client";
import { CONTACT_PAGE_QUERY } from "../../../sanity/lib/queries";

export const dynamic = "force-dynamic";

async function getContactPage() {
  try {
    return await client.withConfig({ useCdn: false }).fetch(CONTACT_PAGE_QUERY);
  } catch (error) {
    console.error("Failed to load Sanity Contact page", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const page = await getContactPage();

  return {
    title: page?.seo?.title || page?.title || "Contact Us | ChildFund Cambodia",
    description:
      page?.seo?.description || "Get in touch with ChildFund Cambodia.",
  };
}

export default async function SanityContactPage() {
  const page = await getContactPage();

  return <SanityContactSections sections={page?.sections} />;
}
