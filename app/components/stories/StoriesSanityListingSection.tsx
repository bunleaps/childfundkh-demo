import { client } from "../../../sanity/lib/client";
import { STORIES_QUERY } from "../../../sanity/lib/queries";
import { StoriesListingSection, type SanityStoryListingItem } from "./StoriesListingSection";

async function getStories() {
  try {
    return await client
      .withConfig({ useCdn: false })
      .fetch<SanityStoryListingItem[]>(STORIES_QUERY);
  } catch (error) {
    console.error("Failed to load Sanity stories", error);
    return [];
  }
}

export async function StoriesSanityListingSection() {
  const stories = await getStories();

  return <StoriesListingSection stories={stories} />;
}
