import { cache } from "react";
import { client } from "../../sanity/lib/client";
import { SITE_SETTINGS_QUERY } from "../../sanity/lib/queries";
import { contact, footer, navigationLinks } from "./site";

export type SiteImage = {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
};

export type SiteLink = {
  label: string;
  href: string;
};

export type SiteNavigationLink = SiteLink & {
  items?: SiteLink[];
};

export type SiteContactChannel = SiteLink & {
  type: "email" | "phone";
};

export type SiteSettings = {
  title: string;
  logo: SiteImage;
  footerLogo: SiteImage;
  navigation: SiteNavigationLink[];
  footerDescription: string;
  address: string;
  socialLinks: SiteLink[];
  contactChannels: SiteContactChannel[];
  footerContactLinks: SiteLink[];
  footerColumns: Array<{
    title: string;
    links: SiteLink[];
  }>;
};

type SanityImage = Partial<SiteImage> | null;

type SanitySettings = {
  title?: string | null;
  logo?: SanityImage;
  footerLogo?: SanityImage;
  navigation?: Array<
    | {
        label?: string | null;
        href?: string | null;
        isHidden?: boolean | null;
        children?: Array<
          | {
              _key?: string | null;
              label?: string | null;
              href?: string | null;
              isHidden?: boolean | null;
            }
          | null
        > | null;
      }
    | null
  > | null;
  footerDescription?: string | null;
  address?: string | null;
  socialLinks?: Array<
    | {
        label?: string | null;
        href?: string | null;
      }
    | null
  > | null;
  contactChannels?: Array<
    | {
        label?: string | null;
        href?: string | null;
      }
    | null
  > | null;
  footerNavigation?: Array<
    | {
        title?: string | null;
        isHidden?: boolean | null;
        links?: Array<
          | {
              label?: string | null;
              href?: string | null;
              isHidden?: boolean | null;
            }
          | null
        > | null;
      }
    | null
  > | null;
};

const fallbackSettings: SiteSettings = {
  title: "ChildFund Cambodia",
  logo: {
    src: "/assets/logo.png",
    alt: "ChildFund Cambodia logo",
    width: 714,
    height: 188,
  },
  footerLogo: {
    ...footer.logo,
  },
  navigation: navigationLinks.map((item) => ({
    label: item.label,
    href: item.href,
    items: "items" in item ? item.items.map((child) => ({ ...child })) : undefined,
  })),
  footerDescription: footer.description,
  address: footer.address,
  socialLinks: footer.socialLinks.map((link) => ({ ...link })),
  contactChannels: contact.channels.map((channel) => ({ ...channel })),
  footerContactLinks: footer.contact.map((item) => ({
    label: `${item.label}: ${item.value}`,
    href: item.href,
  })),
  footerColumns: footer.columns.map((column) => ({
    title: column.title,
    links: column.links.map((link) => ({ ...link })),
  })),
};

function hasText(value?: string | null): value is string {
  return Boolean(value?.trim());
}

function normalizeImage(
  image: SanityImage | undefined,
  fallback: SiteImage,
  fallbackAlt: string,
): SiteImage {
  if (!image?.src) {
    return fallback;
  }

  return {
    src: image.src,
    alt: image.alt || fallbackAlt,
    caption: image.caption,
    width: image.width || fallback.width,
    height: image.height || fallback.height,
  };
}

function normalizeLinks(
  links?: Array<
    { label?: string | null; href?: string | null; isHidden?: boolean | null } | null
  > | null,
): SiteLink[] {
  return (links || [])
    .filter((link): link is NonNullable<typeof link> =>
      Boolean(link && link.isHidden !== true && hasText(link.label) && hasText(link.href)),
    )
    .map((link) => ({
      label: link.label!.trim(),
      href: link.href!.trim(),
    }));
}

function normalizeNavigation(
  navigation?: SanitySettings["navigation"],
): SiteNavigationLink[] {
  return (navigation || [])
    .filter((item): item is NonNullable<typeof item> =>
      Boolean(
        item &&
          item.isHidden !== true &&
          hasText(item.label) &&
          (hasText(item.href) || normalizeLinks(item.children).length),
      ),
    )
    .map((item) => {
      const children = normalizeLinks(item.children);

      return {
        label: item.label!.trim(),
        href: hasText(item.href) ? item.href.trim() : "#",
        items: children.length ? children : undefined,
      };
    });
}

function inferContactType(href: string): SiteContactChannel["type"] {
  return href.toLowerCase().startsWith("tel:") ? "phone" : "email";
}

function normalizeContactChannels(
  links?: SanitySettings["contactChannels"],
): SiteContactChannel[] {
  return normalizeLinks(links).map((link) => ({
    ...link,
    type: inferContactType(link.href),
  }));
}

function normalizeFooterColumns(
  columns?: SanitySettings["footerNavigation"],
): SiteSettings["footerColumns"] {
  return (columns || [])
    .filter((column): column is NonNullable<typeof column> =>
      Boolean(column && column.isHidden !== true && hasText(column.title)),
    )
    .map((column) => ({
      title: column.title!.trim(),
      links: normalizeLinks(column.links),
    }))
    .filter((column) => column.links.length);
}

function normalizeSiteSettings(settings?: SanitySettings | null): SiteSettings {
  if (!settings) {
    return fallbackSettings;
  }

  const title = hasText(settings.title)
    ? settings.title.trim()
    : fallbackSettings.title;
  const navigation = normalizeNavigation(settings.navigation);
  const footerColumns = normalizeFooterColumns(settings.footerNavigation);
  const socialLinks = normalizeLinks(settings.socialLinks);
  const contactChannels = normalizeContactChannels(settings.contactChannels);
  const footerContactLinks = contactChannels.map(({ label, href }) => ({
    label,
    href,
  }));
  const logo = normalizeImage(settings.logo, fallbackSettings.logo, title);

  return {
    title,
    logo,
    footerLogo: normalizeImage(
      settings.footerLogo,
      settings.logo?.src ? logo : fallbackSettings.footerLogo,
      title,
    ),
    navigation: navigation.length ? navigation : fallbackSettings.navigation,
    footerDescription: hasText(settings.footerDescription)
      ? settings.footerDescription.trim()
      : fallbackSettings.footerDescription,
    address: hasText(settings.address)
      ? settings.address.trim()
      : fallbackSettings.address,
    socialLinks: socialLinks.length ? socialLinks : fallbackSettings.socialLinks,
    contactChannels: contactChannels.length
      ? contactChannels
      : fallbackSettings.contactChannels,
    footerContactLinks: footerContactLinks.length
      ? footerContactLinks
      : fallbackSettings.footerContactLinks,
    footerColumns: footerColumns.length
      ? footerColumns
      : fallbackSettings.footerColumns,
  };
}

export const getSiteSettings = cache(async () => {
  try {
    const settings = await client
      .withConfig({ useCdn: false })
      .fetch<SanitySettings | null>(SITE_SETTINGS_QUERY);

    return normalizeSiteSettings(settings);
  } catch (error) {
    console.error("Failed to load Sanity site settings", error);
    return fallbackSettings;
  }
});
