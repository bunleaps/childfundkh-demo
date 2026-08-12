import React from "react";
import { ContactSection } from "../../components/ContactSection";
import { ChildProtectionProgramsSection } from "../../components/what-we-do/ChildProtectionProgramsSection";
import { ChildProtectionSection } from "../../components/what-we-do/ChildProtectionSection";
import { DisasterProgramsSection } from "../../components/what-we-do/DisasterProgramsSection";
import { DisasterRiskSection } from "../../components/what-we-do/DisasterRiskSection";
import { EducationQuoteSection } from "../../components/what-we-do/EducationQuoteSection";
import { EducationWidgetSection } from "../../components/what-we-do/EducationWidgetSection";
import { HealthSection } from "../../components/what-we-do/HealthSection";
import { HeroSection } from "../../components/what-we-do/HeroSection";
import { SocialEmotionalSection } from "../../components/what-we-do/SocialEmotionalSection";
import { brandColors } from "../../data/site";

export default function WhatWeDoPage() {
  return (
    <>
      <HeroSection />
      <EducationQuoteSection />
      <EducationWidgetSection />
      <DisasterRiskSection />
      <DisasterProgramsSection />
      <HealthSection />
      <ChildProtectionSection />
      <ChildProtectionProgramsSection />
      <SocialEmotionalSection />
      <ContactSection backgroundColor={brandColors.darkGreen} />
    </>
  );
}
