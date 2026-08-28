import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FiCalendar } from "react-icons/fi";
import { ContactSection } from "../ContactSection";
import { brandColors, stories } from "../../data/site";

type Story = (typeof stories)[number];
type DetailedStory = Extract<Story, { detail: unknown }>;
type StoryBlock = DetailedStory["detail"]["blocks"][number];

function hasDetail(story: Story): story is DetailedStory {
  return "detail" in story;
}

function QuoteBlock({ block }: { block: Extract<StoryBlock, { type: "quote" }> }) {
  const isRightAligned = block.align === "right";
  const gridColumns = isRightAligned
    ? "sm:grid-cols-[minmax(0,1fr)_8rem]"
    : "sm:grid-cols-[8rem_minmax(0,1fr)]";

  return (
    <figure
      className={`my-8 grid items-center gap-5 sm:my-10 ${gridColumns}`}
    >
      <div
        aria-hidden="true"
        className={`font-block-random-2 text-[8rem] leading-[0.72] text-[#0B3D25] sm:text-[10rem] ${
          isRightAligned ? "sm:order-2 sm:text-right" : ""
        }`}
      >
        {isRightAligned ? "”" : "“"}
      </div>
      <blockquote
        className={`max-w-2xl text-sm font-normal leading-7 text-[#0B3D25] sm:text-base ${
          isRightAligned ? "sm:ml-auto sm:text-right" : ""
        }`}
      >
        <p>“{block.text}”</p>
        {"attribution" in block ? (
          <figcaption className="mt-3 text-xs text-neutral-500">
            {block.attribution}
          </figcaption>
        ) : null}
      </blockquote>
    </figure>
  );
}

function StoryImageBlock({
  block,
}: {
  block: Extract<StoryBlock, { type: "image" }>;
}) {
  return (
    <figure className="my-9 sm:my-12">
      <Image
        alt={block.image.alt}
        className="mx-auto aspect-[665/435] w-full max-w-[48rem] rounded-xl object-cover shadow-[0_18px_40px_rgba(11,61,37,0.22)]"
        height={block.image.height}
        src={block.image.src}
        width={block.image.width}
      />
      <figcaption className="mx-auto mt-3 max-w-[48rem] text-center text-[11px] font-semibold text-neutral-500">
        {block.caption}
      </figcaption>
    </figure>
  );
}

function StoryContentBlock({ block }: { block: StoryBlock }) {
  if (block.type === "image") {
    return <StoryImageBlock block={block} />;
  }

  if (block.type === "quote") {
    return <QuoteBlock block={block} />;
  }

  return (
    <div className="grid gap-5">
      {block.paragraphs.map((paragraph, index) => (
        <p key={`${paragraph}-${index}`}>{paragraph}</p>
      ))}
    </div>
  );
}

function BasicStoryArticle({ story }: { story: Story }) {
  return (
    <article className="bg-white text-[#0B3D25]">
      <section
        className="px-5 py-12 sm:px-6 lg:px-8"
        style={{ backgroundColor: brandColors.darkGreen }}
      >
        <div className="mx-auto w-full max-w-5xl text-center">
          <Link
            className="text-sm font-semibold text-white/75 transition hover:text-white"
            href="/stories"
          >
            Back to stories
          </Link>
          <h1
            className="mt-6 font-block text-5xl leading-none tracking-normal sm:text-6xl"
            style={{ color: brandColors.neonGreen }}
          >
            {story.title}
          </h1>
        </div>
      </section>

      <div className="font-childfund-sans mx-auto w-full max-w-5xl px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Image
          alt={story.image.alt}
          className="aspect-[665/435] w-full rounded-2xl object-cover"
          height={story.image.height}
          priority
          src={story.image.src}
          width={story.image.width}
        />

        <div className="mx-auto mt-10 max-w-3xl">
          <p className="text-xl leading-8">{story.brief}</p>
          <div className="mt-8 grid gap-6 text-base leading-7 text-slate-700">
            {story.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export function StoryDetailArticle({ story }: { story: Story }) {
  if (!hasDetail(story)) {
    return <BasicStoryArticle story={story} />;
  }

  return (
    <>
      <article className="bg-white text-neutral-900">
        <section className="relative min-h-[440px] overflow-hidden sm:min-h-[560px] lg:min-h-[650px]">
          <Image
            alt={story.image.alt}
            className="absolute inset-0 h-full w-full object-cover"
            height={story.image.height}
            priority
            src={story.image.src}
            width={story.image.width}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/35" />
        </section>

        <section
          className="px-5 py-8 sm:px-6 lg:px-8"
          style={{ backgroundColor: brandColors.darkGreen }}
        >
          <div className="mx-auto w-full max-w-5xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-white/70">
              <Link className="transition hover:text-white" href="/stories">
                Our Story
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-white">{story.title}</span>
            </div>
            <h1 className="mt-6 max-w-4xl font-block text-3xl uppercase leading-none tracking-normal text-[#CFFE18] sm:text-4xl lg:text-5xl">
              {story.title}
            </h1>
            <div className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-white/75">
              <FiCalendar aria-hidden="true" className="size-4" />
              {story.date}
            </div>
          </div>
        </section>

        <section className="font-childfund-sans px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="mx-auto w-full max-w-4xl">
            <div className="grid gap-5 text-sm font-normal leading-7 text-neutral-900 sm:text-base sm:leading-8">
              {story.detail.intro.map((paragraph, index) => (
                <p key={`${paragraph}-${index}`}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-2 text-sm font-normal leading-7 text-neutral-900 sm:text-base sm:leading-8">
              {story.detail.blocks.map((block, index) => (
                <StoryContentBlock block={block} key={`${block.type}-${index}`} />
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-xs font-extrabold text-neutral-500">Share on</p>
              <div className="mt-3 flex justify-center gap-3">
                {[
                  { label: "Facebook", icon: FaFacebookF, href: "https://www.facebook.com/" },
                  { label: "LinkedIn", icon: FaLinkedinIn, href: "https://www.linkedin.com/" },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      aria-label={item.label}
                      className="flex size-9 items-center justify-center rounded-full bg-[#0B3D25] text-white transition hover:-translate-y-0.5"
                      href={item.href}
                      key={item.label}
                    >
                      <Icon aria-hidden="true" className="size-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </article>

      <ContactSection backgroundColor="white" />
    </>
  );
}
