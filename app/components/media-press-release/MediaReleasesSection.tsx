import { mediaPressReleaseMediaReleases } from "../../data/site";
import { client } from "../../../sanity/lib/client";
import { MEDIA_RELEASES_QUERY } from "../../../sanity/lib/queries";
import {
  MediaReleasesCarousel,
  type MediaReleaseCard,
} from "./MediaReleasesCarousel";

type SanityImage = {
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
};

type SanityMediaRelease = {
  _id?: string;
  title?: string;
  coverImage?: SanityImage;
  fileUrl?: string;
  externalUrl?: string;
};

function fallbackReleases(): MediaReleaseCard[] {
  return mediaPressReleaseMediaReleases.items.map((release) => ({
    id: release.title,
    title: release.title,
    href: release.href,
    image: release.image,
  }));
}

function normalizeReleases(releases: SanityMediaRelease[]): MediaReleaseCard[] {
  const fallback = fallbackReleases();

  return releases
    .map((release, index) => {
      const fallbackRelease = fallback[index % fallback.length];
      const href = release.externalUrl || release.fileUrl || fallbackRelease?.href;
      const image = release.coverImage?.src
        ? release.coverImage
        : fallbackRelease?.image;

      if (!release.title || !href || !image?.src) {
        return null;
      }

      return {
        id: release._id || release.title,
        title: release.title,
        href,
        image: {
          src: image.src,
          alt: image.alt || release.title,
          width: image.width || 292,
          height: image.height || 390,
        },
      };
    })
    .filter((release): release is MediaReleaseCard => Boolean(release));
}

async function getMediaReleases() {
  try {
    const releases = await client
      .withConfig({ useCdn: false })
      .fetch<SanityMediaRelease[]>(MEDIA_RELEASES_QUERY);
    const normalizedReleases = normalizeReleases(releases);

    return normalizedReleases.length ? normalizedReleases : fallbackReleases();
  } catch (error) {
    console.error("Failed to load Sanity media releases", error);
    return fallbackReleases();
  }
}

export async function MediaReleasesSection() {
  const releases = await getMediaReleases();

  return <MediaReleasesCarousel releases={releases} />;
}
