import { notFound } from "next/navigation";
import { StoryDetailArticle } from "../../../components/stories/StoryDetailArticle";
import { stories } from "../../../data/site";

export function generateStaticParams() {
  return stories.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({ params }: PageProps<"/stories/[slug]">) {
  const { slug } = await params;
  const story = stories.find((item) => item.slug === slug);

  return {
    title: story ? `${story.title} | ChildFund Cambodia` : "Story",
  };
}

export default async function StoryPage({ params }: PageProps<"/stories/[slug]">) {
  const { slug } = await params;
  const story = stories.find((item) => item.slug === slug);

  if (!story) {
    notFound();
  }

  return <StoryDetailArticle story={story} />;
}
