import { LeadershipTeamSection } from "../../../components/theory-and-team/LeadershipTeamSection";
import { PovertyReasonsSection } from "../../../components/theory-and-team/PovertyReasonsSection";
import { ProgramThemesSection } from "../../../components/theory-and-team/ProgramThemesSection";
import { TheoryAndTeamHero } from "../../../components/theory-and-team/TheoryAndTeamHero";
import { ContactSection } from "../../../components/ContactSection";
import { GenericSanityPageSections } from "../../../components/sanity/GenericSanityPageSections";
import { buildSanityMetadata } from "../../../components/sanity/metadata";
import { brandColors } from "../../../data/site";
import { client } from "../../../../sanity/lib/client";
import { PAGE_BY_ID_QUERY } from "../../../../sanity/lib/queries";

export const dynamic = "force-dynamic";

async function getTheoryAndTeamPage() {
  return client.withConfig({ useCdn: false }).fetch(PAGE_BY_ID_QUERY, {
    id: "theoryAndTeamPage",
  });
}

export async function generateMetadata() {
  const page = await getTheoryAndTeamPage();

  return buildSanityMetadata({
    fallbackTitle: "Our Theory and Team | ChildFund Cambodia",
    fallbackDescription:
      "Learn about ChildFund Cambodia's approach, program themes, and leadership team.",
    page,
  });
}

export default async function OurTheoryAndTeam() {
  const page = await getTheoryAndTeamPage();
  const hasSanitySections = Boolean(page?.sections?.length);

  if (hasSanitySections) {
    return <GenericSanityPageSections sections={page.sections} />;
  }

  return (
    <>
      <TheoryAndTeamHero />
      <PovertyReasonsSection />
      <ProgramThemesSection />
      <LeadershipTeamSection />
      <ContactSection backgroundColor={brandColors.darkGreen} />
    </>
  );
}
