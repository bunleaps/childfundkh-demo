import type { Metadata } from "next";
import { ContactSection } from "../../components/ContactSection";
import { ContactFaqSection } from "../../components/contact-us/ContactFaqSection";
import { ContactFormSection } from "../../components/contact-us/ContactFormSection";
import { ContactHeroSection } from "../../components/contact-us/ContactHeroSection";
import { ContactMapSection } from "../../components/contact-us/ContactMapSection";
import { brandColors, contactPage } from "../../data/site";

export const metadata: Metadata = contactPage.metadata;

export default function ContactUsPage() {
  return (
    <>
      <ContactHeroSection />
      <ContactFormSection />
      <ContactMapSection />
      <ContactFaqSection />
      <ContactSection backgroundColor={brandColors.darkGreen} />
    </>
  );
}
