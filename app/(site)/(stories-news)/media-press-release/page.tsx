import { FeaturedVideosSection } from "@/app/components/media-press-release/FeaturedVideosSection";
import { MediaReleasesSection } from "@/app/components/media-press-release/MediaReleasesSection";
import { MediaPressReleaseHero } from "@/app/components/media-press-release/MediaPressReleaseHero";
import { PublicationsSection } from "@/app/components/media-press-release/PublicationsSection";
import { ContactSection } from "@/app/components/ContactSection";
import { GenericSanityPageSections } from "@/app/components/sanity/GenericSanityPageSections";
import { buildSanityMetadata } from "@/app/components/sanity/metadata";
import { brandColors } from "@/app/data/site";
import { client } from "@/sanity/lib/client";
import { PAGE_BY_ID_QUERY } from "@/sanity/lib/queries";

export const dynamic = "force-dynamic";

async function getMediaPressReleasePage() {
  return client.withConfig({ useCdn: false }).fetch(PAGE_BY_ID_QUERY, {
    id: "mediaPressReleasePage",
  });
}

export async function generateMetadata() {
  const page = await getMediaPressReleasePage();

  return buildSanityMetadata({
    fallbackTitle: "Media & Publications | ChildFund Cambodia",
    fallbackDescription:
      "Explore ChildFund Cambodia publications, media releases, and featured videos.",
    page,
  });
}

export default async function MediaPressReleasePage() {
  const page = await getMediaPressReleasePage();
  const hasSanitySections = Boolean(page?.sections?.length);

  return (
    <>
      {hasSanitySections ? (
        <GenericSanityPageSections sections={page.sections} />
      ) : (
        <>
          <MediaPressReleaseHero />
          <FeaturedVideosSection />
          <PublicationsSection />
          <MediaReleasesSection />
        </>
      )}
      <ContactSection backgroundColor={brandColors.darkGreen} />
    </>
  );
}
