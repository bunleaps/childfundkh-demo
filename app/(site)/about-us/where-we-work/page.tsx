import { ContactSection } from "../../../components/ContactSection";
import { HistorySection } from "../../../components/where-we-work/HistorySection";
import { OurOfficesSection } from "../../../components/where-we-work/OurOfficesSection";
import { WhereWeWorkHero } from "../../../components/where-we-work/WhereWeWorkHero";
import { brandColors } from "../../../data/site";

export default function WhereWeWork() {
  return (
    <>
      <WhereWeWorkHero />
      <OurOfficesSection />
      <HistorySection />
      <ContactSection backgroundColor={brandColors.darkGreen} />
    </>
  );
}
