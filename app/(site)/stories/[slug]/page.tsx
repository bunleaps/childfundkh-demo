import { notFound } from "next/navigation";
import { SanityStoryDetailArticle } from "../../../components/stories/SanityStoryDetailArticle";
import { StoryDetailArticle } from "../../../components/stories/StoryDetailArticle";
import { buildSanityMetadata } from "../../../components/sanity/metadata";
import { stories } from "../../../data/site";
import { client } from "../../../../sanity/lib/client";
import {
  STORY_BY_SLUG_QUERY,
  STORY_SLUGS_QUERY,
} from "../../../../sanity/lib/queries";

export const dynamic = "force-dynamic";

type StorySlug = {
  slug?: string;
};

async function getSanityStory(slug: string) {
  return client.withConfig({ useCdn: false }).fetch(STORY_BY_SLUG_QUERY, {
    slug,
  });
}

export async function generateStaticParams() {
  const sanitySlugs = await client
    .withConfig({ useCdn: false })
    .fetch<StorySlug[]>(STORY_SLUGS_QUERY);
  const slugs = new Set([
    ...stories.map((story) => story.slug),
    ...sanitySlugs.map((story) => story.slug).filter(Boolean),
  ]);

  return Array.from(slugs).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/stories/[slug]">) {
  const { slug } = await params;
  const sanityStory = await getSanityStory(slug);
  const staticStory = stories.find((item) => item.slug === slug);

  if (sanityStory) {
    return buildSanityMetadata({
      fallbackTitle: `${sanityStory.title || "Story"} | ChildFund Cambodia`,
      fallbackDescription: sanityStory.excerpt || "",
      page: sanityStory,
    });
  }

  return {
    title: staticStory ? `${staticStory.title} | ChildFund Cambodia` : "Story",
    description: staticStory?.brief,
  };
}

export default async function StoryPage({ params }: PageProps<"/stories/[slug]">) {
  const { slug } = await params;
  const sanityStory = await getSanityStory(slug);

  if (sanityStory) {
    return <SanityStoryDetailArticle story={sanityStory} />;
  }

  const story = stories.find((item) => item.slug === slug);

  if (!story) {
    notFound();
  }

  return <StoryDetailArticle story={story} />;
}
