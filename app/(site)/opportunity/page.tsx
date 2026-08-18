import { ContactSection } from "../../components/ContactSection";
import { OpportunityHeroSection } from "../../components/opportunity/OpportunityHeroSection";
import { OpportunityOpeningsSection } from "../../components/opportunity/OpportunityOpeningsSection";
import { GenericSanityPageSections } from "../../components/sanity/GenericSanityPageSections";
import { buildSanityMetadata } from "../../components/sanity/metadata";
import { brandColors, opportunityPage } from "../../data/site";
import { client } from "../../../sanity/lib/client";
import { JOBS_QUERY, PAGE_BY_ID_QUERY } from "../../../sanity/lib/queries";

export const dynamic = "force-dynamic";

async function getOpportunityPageData() {
  const [page, jobs] = await Promise.all([
    client.withConfig({ useCdn: false }).fetch(PAGE_BY_ID_QUERY, {
      id: "opportunityPage",
    }),
    client.withConfig({ useCdn: false }).fetch(JOBS_QUERY),
  ]);

  return { page, jobs };
}

export async function generateMetadata() {
  const { page } = await getOpportunityPageData();

  return buildSanityMetadata({
    fallbackTitle: String(opportunityPage.metadata.title || "Opportunity"),
    fallbackDescription:
      opportunityPage.metadata.description ||
      "Explore job opportunities and ways to work with ChildFund Cambodia.",
    page,
  });
}

export default async function OpportunityPage() {
  const { page, jobs } = await getOpportunityPageData();
  const hasSanitySections = Boolean(page?.sections?.length);

  return (
    <>
      {hasSanitySections ? (
        <GenericSanityPageSections sections={page.sections} />
      ) : (
        <>
          <OpportunityHeroSection />
          <OpportunityOpeningsSection jobs={jobs} />
        </>
      )}
      <ContactSection backgroundColor={brandColors.darkGreen} />
    </>
  );
}
