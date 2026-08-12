import type { Metadata } from "next";
import { ContactSection } from "../../components/ContactSection";
import { OpportunityHeroSection } from "../../components/opportunity/OpportunityHeroSection";
import { OpportunityOpeningsSection } from "../../components/opportunity/OpportunityOpeningsSection";
import { brandColors, opportunityPage } from "../../data/site";

export const metadata: Metadata = opportunityPage.metadata;

export default function OpportunityPage() {
  return (
    <>
      <OpportunityHeroSection />
      <OpportunityOpeningsSection />
      <ContactSection backgroundColor={brandColors.darkGreen} />
    </>
  );
}
