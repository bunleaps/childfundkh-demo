import React from "react";
import { FeaturedVideosSection } from "@/app/components/media-press-release/FeaturedVideosSection";
import { MediaReleasesSection } from "@/app/components/media-press-release/MediaReleasesSection";
import { MediaPressReleaseHero } from "@/app/components/media-press-release/MediaPressReleaseHero";
import { PublicationsSection } from "@/app/components/media-press-release/PublicationsSection";
import { ContactSection } from "@/app/components/ContactSection";
import { brandColors } from "@/app/data/site";

export const dynamic = "force-dynamic";

export default function MediaPressReleasePage() {
  return (
    <>
      <MediaPressReleaseHero />
      <FeaturedVideosSection />
      <PublicationsSection />
      <MediaReleasesSection />
      <ContactSection backgroundColor={brandColors.darkGreen} />
    </>
  );
}
