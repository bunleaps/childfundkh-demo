import { CollaboratorsIntroSection } from "../../../components/partners-collaborators/CollaboratorsIntroSection";
import { CollaboratorsLogosSection } from "../../../components/partners-collaborators/CollaboratorsLogosSection";
import { PartnersCollaboratorsHero } from "../../../components/partners-collaborators/PartnersCollaboratorsHero";
import { PartnersIntroSection } from "../../../components/partners-collaborators/PartnersIntroSection";
import { PartnersListSection } from "../../../components/partners-collaborators/PartnersListSection";
import { ContactSection } from "../../../components/ContactSection";
import { GenericSanityPageSections } from "../../../components/sanity/GenericSanityPageSections";
import { buildSanityMetadata } from "../../../components/sanity/metadata";
import { client } from "../../../../sanity/lib/client";
import { PAGE_BY_ID_QUERY } from "../../../../sanity/lib/queries";

export const dynamic = "force-dynamic";

async function getPartnersCollaboratorsPage() {
  return client.withConfig({ useCdn: false }).fetch(PAGE_BY_ID_QUERY, {
    id: "partnersCollaboratorsPage",
  });
}

export async function generateMetadata() {
  const page = await getPartnersCollaboratorsPage();

  return buildSanityMetadata({
    fallbackTitle: "Our Partners & Collaborators | ChildFund Cambodia",
    fallbackDescription:
      "Meet the partners and collaborators working with ChildFund Cambodia.",
    page,
  });
}

export default async function OurPartnersCollaboratorsPage() {
  const page = await getPartnersCollaboratorsPage();
  const hasSanitySections = Boolean(page?.sections?.length);

  if (hasSanitySections) {
    return <GenericSanityPageSections sections={page.sections} />;
  }

  return (
    <>
      <PartnersCollaboratorsHero />
      <PartnersIntroSection />
      <PartnersListSection />
      <CollaboratorsIntroSection />
      <CollaboratorsLogosSection />
      <ContactSection />
    </>
  );
}
