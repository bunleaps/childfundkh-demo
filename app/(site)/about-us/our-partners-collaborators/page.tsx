import { CollaboratorsIntroSection } from "../../../components/partners-collaborators/CollaboratorsIntroSection";
import { CollaboratorsLogosSection } from "../../../components/partners-collaborators/CollaboratorsLogosSection";
import { PartnersCollaboratorsHero } from "../../../components/partners-collaborators/PartnersCollaboratorsHero";
import { PartnersIntroSection } from "../../../components/partners-collaborators/PartnersIntroSection";
import { PartnersListSection } from "../../../components/partners-collaborators/PartnersListSection";
import { ContactSection } from "../../../components/ContactSection";

export default function OurPartnersCollaboratorsPage() {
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
