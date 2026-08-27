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
  publishedAt?: string;
  coverSource?: string;
  coverImage?: SanityImage;
  fileUrl?: string;
  fileMimeType?: string;
  externalUrl?: string;
};

function fallbackReleases(): MediaReleaseCard[] {
  return mediaPressReleaseMediaReleases.items.map((release) => ({
    id: release.title,
    title: release.title,
    href: release.href,
    preview: {
      type: "image",
      image: release.image,
    },
  }));
}

function isPdfRelease(release: SanityMediaRelease) {
  return (
    Boolean(release.fileUrl) &&
    (release.fileMimeType === "application/pdf" ||
      release.fileUrl?.toLowerCase().includes(".pdf"))
  );
}

function normalizeReleases(releases: SanityMediaRelease[]): MediaReleaseCard[] {
  const fallback = fallbackReleases();

  return releases
    .map<MediaReleaseCard | null>((release, index) => {
      const fallbackRelease = fallback[index % fallback.length];
      const href =
        release.externalUrl || release.fileUrl || fallbackRelease?.href;
      const shouldUseManualCover =
        release.coverSource === "manual" && Boolean(release.coverImage?.src);

      if (!release.title || !href) {
        return null;
      }

      if (!shouldUseManualCover && isPdfRelease(release) && release.fileUrl) {
        const pdfCard: MediaReleaseCard = {
          id: release._id || release.title,
          title: release.title,
          href,
          publishedAt: release.publishedAt,
          preview: {
            type: "pdf",
            url: release.fileUrl,
            title: release.title,
          },
        };

        return pdfCard;
      }

      const image = release.coverImage?.src
        ? release.coverImage
        : fallbackRelease?.preview.type === "image"
          ? fallbackRelease.preview.image
          : null;

      if (!image?.src) {
        return null;
      }

      const imageCard: MediaReleaseCard = {
        id: release._id || release.title,
        title: release.title,
        href,
        publishedAt: release.publishedAt,
        preview: {
          type: "image",
          image: {
            src: image.src,
            alt: image.alt || release.title,
            width: image.width || 292,
            height: image.height || 390,
          },
        },
      };

      return imageCard;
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
