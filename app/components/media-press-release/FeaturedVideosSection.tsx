import { mediaPressReleaseVideos } from "../../data/site";
import { client } from "../../../sanity/lib/client";
import { FEATURED_VIDEOS_QUERY } from "../../../sanity/lib/queries";
import {
  FeaturedVideosCarousel,
  type FeaturedVideoCard,
} from "./FeaturedVideosCarousel";

type SanityImage = {
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
};

type SanityFeaturedVideo = {
  _id?: string;
  title?: string;
  url?: string;
  description?: string;
  thumbnail?: SanityImage;
};

function fallbackVideos(): FeaturedVideoCard[] {
  return mediaPressReleaseVideos.map((video) => ({
    id: video.href,
    title: video.title,
    href: video.href,
    description: video.description,
    image: video.image,
  }));
}

function normalizeVideos(videos: SanityFeaturedVideo[]): FeaturedVideoCard[] {
  const fallback = fallbackVideos();

  return videos
    .map((video, index) => {
      const fallbackVideo = fallback[index % fallback.length];

      if (!video.title || !video.url) {
        return null;
      }

      const image = video.thumbnail?.src ? video.thumbnail : fallbackVideo?.image;

      if (!image?.src) {
        return null;
      }

      return {
        id: video._id || video.url,
        title: video.title,
        href: video.url,
        description: video.description || fallbackVideo?.description || "",
        image: {
          src: image.src,
          alt: image.alt || video.title,
          width: image.width || 570,
          height: image.height || 340,
        },
      };
    })
    .filter((video): video is FeaturedVideoCard => Boolean(video));
}

async function getFeaturedVideos() {
  try {
    const videos = await client
      .withConfig({ useCdn: false })
      .fetch<SanityFeaturedVideo[]>(FEATURED_VIDEOS_QUERY);
    const normalizedVideos = normalizeVideos(videos);

    return normalizedVideos.length ? normalizedVideos : fallbackVideos();
  } catch (error) {
    console.error("Failed to load Sanity featured videos", error);
    return fallbackVideos();
  }
}

export async function FeaturedVideosSection() {
  const videos = await getFeaturedVideos();

  return <FeaturedVideosCarousel videos={videos} />;
}
