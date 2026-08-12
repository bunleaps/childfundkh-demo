import { StoriesHeroSection } from "../../components/stories/StoriesHeroSection";
import { StoriesListingSection } from "../../components/stories/StoriesListingSection";

export default function StoriesPage() {
  return (
    <main className="text-[#0B3D25]">
      <StoriesHeroSection />
      <StoriesListingSection />
    </main>
  );
}
