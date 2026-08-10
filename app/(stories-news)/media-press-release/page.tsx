import React from "react";
import { FeaturedVideosSection } from "@/app/components/media-press-release/FeaturedVideosSection";
import { MediaPressReleaseHero } from "@/app/components/media-press-release/MediaPressReleaseHero";
import { PublicationsSection } from "@/app/components/media-press-release/PublicationsSection";
import { ContactSection } from "@/app/components/ContactSection";
import { brandColors } from "@/app/data/site";

export default function MediaPressReleasePage() {
  return (
    <>
      <MediaPressReleaseHero />
      <FeaturedVideosSection />
      <PublicationsSection />
      {/*Media Release -- need to be done but later after assets is done*/}
      <ContactSection backgroundColor={brandColors.darkGreen} />
    </>
  );
}
