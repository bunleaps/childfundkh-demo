import { mediaPressReleasePublications } from "../../data/site";
import { client } from "../../../sanity/lib/client";
import { PUBLICATION_TOPICS_QUERY } from "../../../sanity/lib/queries";
import {
  PublicationsCarousel,
  type PublicationTopicCard,
} from "./PublicationsCarousel";

type SanityImage = {
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
};

type SanityPublicationTopicCard = {
  _id?: string;
  title?: string;
  slug?: string;
  description?: string;
  coverImage?: SanityImage;
  publications?: {
    coverImage?: SanityImage;
  }[];
};

function fallbackTopics(): PublicationTopicCard[] {
  return mediaPressReleasePublications.topics.map((topic) => ({
    id: topic.slug,
    slug: topic.slug,
    title: topic.title,
    image: topic.image,
  }));
}

function normalizeTopics(
  topics: SanityPublicationTopicCard[],
): PublicationTopicCard[] {
  const fallbackBySlug = new Map(
    fallbackTopics().map((topic) => [topic.slug, topic]),
  );

  return topics
    .map((topic) => {
      if (!topic.title || !topic.slug) {
        return null;
      }

      const fallback = fallbackBySlug.get(topic.slug);
      const image = topic.coverImage?.src
        ? topic.coverImage
        : topic.publications?.[0]?.coverImage?.src
          ? topic.publications[0].coverImage
          : fallback?.image;

      if (!image?.src) {
        return null;
      }

      return {
        id: topic._id || topic.slug,
        slug: topic.slug,
        title: topic.title,
        image: {
          src: image.src,
          alt: image.alt || topic.title,
          width: image.width || 275,
          height: image.height || 390,
        },
      };
    })
    .filter((topic): topic is PublicationTopicCard => Boolean(topic));
}

async function getPublicationTopics() {
  try {
    const topics = await client
      .withConfig({ useCdn: false })
      .fetch<SanityPublicationTopicCard[]>(PUBLICATION_TOPICS_QUERY);
    const normalizedTopics = normalizeTopics(topics);

    return normalizedTopics.length ? normalizedTopics : fallbackTopics();
  } catch (error) {
    console.error("Failed to load Sanity publication topics", error);
    return fallbackTopics();
  }
}

export async function PublicationsSection() {
  const topics = await getPublicationTopics();

  return <PublicationsCarousel topics={topics} />;
}
