import { StoriesHeroSection } from "../../components/stories/StoriesHeroSection";
import { StoriesListingSection } from "../../components/stories/StoriesListingSection";
import { GenericSanityPageSections } from "../../components/sanity/GenericSanityPageSections";
import { buildSanityMetadata } from "../../components/sanity/metadata";
import { client } from "../../../sanity/lib/client";
import { PAGE_BY_ID_QUERY, STORIES_QUERY } from "../../../sanity/lib/queries";

export const dynamic = "force-dynamic";

async function getStoriesPageData() {
  const [page, stories] = await Promise.all([
    client.withConfig({ useCdn: false }).fetch(PAGE_BY_ID_QUERY, {
      id: "storiesPage",
    }),
    client.withConfig({ useCdn: false }).fetch(STORIES_QUERY),
  ]);

  return { page, stories };
}

export async function generateMetadata() {
  const { page } = await getStoriesPageData();

  return buildSanityMetadata({
    fallbackTitle: "Stories | ChildFund Cambodia",
    fallbackDescription:
      "Read stories and updates from ChildFund Cambodia's work with children and communities.",
    page,
  });
}

export default async function StoriesPage() {
  const { page, stories } = await getStoriesPageData();
  const hasSanitySections = Boolean(page?.sections?.length);

  return (
    <main className="text-[#0B3D25]">
      {hasSanitySections ? (
        <GenericSanityPageSections sections={page.sections} />
      ) : (
        <>
          <StoriesHeroSection />
          <StoriesListingSection stories={stories} />
        </>
      )}
    </main>
  );
}
