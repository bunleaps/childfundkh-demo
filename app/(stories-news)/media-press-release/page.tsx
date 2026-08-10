import React from "react";
import { FeaturedVideosSection } from "@/app/components/media-press-release/FeaturedVideosSection";
import { MediaPressReleaseHero } from "@/app/components/media-press-release/MediaPressReleaseHero";
import { PublicationsSection } from "@/app/components/media-press-release/PublicationsSection";

export default function MediaPressReleasePage() {
  return (
    <>
      <MediaPressReleaseHero />
      <FeaturedVideosSection />
      <PublicationsSection />
    </>
  );
}
