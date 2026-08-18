import Image from "next/image";
import Link from "next/link";
import { FiCalendar, FiChevronDown, FiUser } from "react-icons/fi";
import { brandColors, stories } from "../../data/site";

type StoryImage = {
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
};

export type SanityStoryListingItem = {
  _id?: string;
  slug?: string;
  title?: string;
  excerpt?: string;
  brief?: string;
  publishedAt?: string;
  date?: string;
  source?: string;
  author?: {
    name?: string;
  };
  featuredImage?: StoryImage;
  image?: StoryImage;
};

type StoryListingItem = {
  id: string;
  slug: string;
  title: string;
  brief: string;
  date: string;
  source: string | undefined;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

const orderedStories = [
  stories[2],
  stories[0],
  stories[1],
  stories[3],
  stories[4],
  stories[5],
];

function formatDate(value?: string) {
  if (!value) {
    return "";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function fallbackStories(): StoryListingItem[] {
  return orderedStories.map((story) => ({
    id: story.slug,
    slug: story.slug,
    title: story.title,
    brief: story.brief,
    date: story.date,
    source: story.source,
    image: story.image,
  }));
}

function normalizeStories(storyItems?: SanityStoryListingItem[]): StoryListingItem[] {
  if (!storyItems?.length) {
    return fallbackStories();
  }

  const normalized = storyItems
    .map((story) => {
      const image = story.featuredImage?.src
        ? story.featuredImage
        : story.image?.src
          ? story.image
          : undefined;

      if (!story.slug || !story.title || !image?.src) {
        return null;
      }

      return {
        id: story._id || story.slug,
        slug: story.slug,
        title: story.title,
        brief: story.excerpt || story.brief || "",
        date: formatDate(story.publishedAt || story.date),
        source: story.author?.name || story.source,
        image: {
          src: image.src,
          alt: image.alt || story.title,
          width: image.width || 665,
          height: image.height || 435,
        },
      };
    })
    .filter((story): story is StoryListingItem => Boolean(story));

  return normalized.length ? normalized : fallbackStories();
}

export function StoriesListingSection({
  stories: storyItems,
}: {
  stories?: SanityStoryListingItem[];
}) {
  const displayStories = normalizeStories(storyItems);

  return (
    <section
      className="px-5 py-9 sm:px-6 lg:px-8 lg:py-12"
      style={{ backgroundColor: brandColors.lightGreen }}
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-9 w-full max-w-[13rem]">
          <label
            className="mb-3 block text-sm font-extrabold text-white"
            htmlFor="story-sort"
          >
            Sort results by
          </label>
          <div className="relative">
            <select
              className="h-9 w-full appearance-none rounded-full border-0 px-5 pr-10 text-sm font-semibold text-white outline-none"
              defaultValue="most-recent"
              id="story-sort"
              style={{ backgroundColor: brandColors.darkGreen }}
            >
              <option value="most-recent">Most Recent</option>
              <option value="oldest">Oldest</option>
            </select>
            <FiChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-white"
            />
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayStories.map((story) => (
            <article
              className="overflow-hidden rounded-[18px] bg-white p-3 text-center shadow-[0_8px_18px_rgba(11,61,37,0.14)]"
              key={story.id}
            >
              <Link
                className="group block focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4"
                href={`/stories/${story.slug}`}
                style={{ outlineColor: brandColors.neonGreen }}
              >
                <Image
                  alt={story.image.alt}
                  className="aspect-[665/435] w-full rounded-[10px] object-cover transition duration-500 group-hover:scale-[1.025]"
                  height={story.image.height}
                  src={story.image.src}
                  width={story.image.width}
                />
              </Link>

              <div className="flex items-center justify-between gap-3 px-1 pt-2 text-[10px] leading-none text-[#0B3D25]/75">
                <span className="inline-flex items-center gap-1">
                  <FiCalendar aria-hidden="true" className="size-3" />
                  {story.date || "Latest"}
                </span>
                {story.source ? (
                  <span className="inline-flex items-center gap-1 text-right">
                    <FiUser aria-hidden="true" className="size-3" />
                    {story.source}
                  </span>
                ) : null}
              </div>

              <div className="px-2 pb-2 pt-3">
                <h2 className="min-h-[2.35rem] text-base font-extrabold leading-tight">
                  {story.title}
                </h2>
                <p
                  className="mx-auto mt-3 min-h-[3.7rem] max-w-[18rem] overflow-hidden text-sm leading-snug text-[#0B3D25]/85"
                  style={{
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                  }}
                >
                  {story.brief}
                </p>
                <Link
                  className="mt-4 inline-flex min-h-8 items-center justify-center rounded-full px-6 py-2 text-xs font-extrabold uppercase text-white transition hover:-translate-y-0.5"
                  href={`/stories/${story.slug}`}
                  style={{ backgroundColor: brandColors.darkGreen }}
                >
                  Read More
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
