import type { Metadata } from "next";

type SeoImage = {
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
};

type SanitySeo = {
  title?: string;
  description?: string;
  keywords?: string[];
  image?: SeoImage;
};

type SanityPageSeo = {
  title?: string;
  seo?: SanitySeo;
};

type SanityMetadataOptions = {
  fallbackTitle: string;
  fallbackDescription: string;
  page?: SanityPageSeo | null;
};

export function buildSanityMetadata({
  fallbackTitle,
  fallbackDescription,
  page,
}: SanityMetadataOptions): Metadata {
  const title = page?.seo?.title || page?.title || fallbackTitle;
  const description = page?.seo?.description || fallbackDescription;
  const keywords = Array.from(
    new Set(
      (page?.seo?.keywords || [])
        .map((keyword) => keyword.trim())
        .filter(Boolean),
    ),
  );
  const image = page?.seo?.image?.src
    ? {
        url: page.seo.image.src,
        alt: page.seo.image.alt || title,
        width: page.seo.image.width,
        height: page.seo.image.height,
      }
    : undefined;

  return {
    title,
    description,
    keywords: keywords.length ? keywords : undefined,
    openGraph: {
      title,
      description,
      images: image ? [image] : undefined,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      images: image ? [image.url] : undefined,
    },
  };
}
