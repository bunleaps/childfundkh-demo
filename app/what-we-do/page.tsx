import React from "react";
import { EducationQuoteSection } from "../components/what-we-do/EducationQuoteSection";
import { EducationWidgetSection } from "../components/what-we-do/EducationWidgetSection";
import { HeroSection } from "../components/what-we-do/HeroSection";

export default function WhatWeDoPage() {
  return (
    <>
      <HeroSection />
      <EducationQuoteSection />
      <EducationWidgetSection />
    </>
  );
}
