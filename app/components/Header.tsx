"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiChevronDown, FiSearch } from "react-icons/fi";
import { brandColors, navigationLinks } from "../data/site";
import type { SiteNavigationLink } from "../data/site-settings";
import { useSiteSettings } from "./SiteSettingsProvider";

const fallbackNavigation: SiteNavigationLink[] = navigationLinks.map((item) => ({
  label: item.label,
  href: item.href,
  items: "items" in item ? item.items.map((child) => ({ ...child })) : undefined,
}));

export function Header() {
  const pathname = usePathname();
  const siteSettings = useSiteSettings();
  const logo = siteSettings?.logo || {
    src: "/assets/logo.png",
    alt: "ChildFund Cambodia logo",
    width: 714,
    height: 188,
  };
  const links = siteSettings?.navigation?.length
    ? siteSettings.navigation
    : fallbackNavigation;
  const hasLightGreenHeader =
    pathname === "/about-us/our-partners-collaborators";
  const hasOverlayHeader = pathname.startsWith("/stories/");

  return (
    <header
      className={`font-block z-50 text-white ${
        hasOverlayHeader ? "absolute inset-x-0 top-0" : "relative"
      }`}
      style={{
        backgroundColor: hasOverlayHeader
          ? "transparent"
          : hasLightGreenHeader
          ? brandColors.lightGreen
          : brandColors.darkGreen,
      }}
    >
      <div className="mx-auto flex min-h-[70px] w-full max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            alt={logo.alt}
            className="h-10 w-auto"
            height={logo.height}
            priority
            src={logo.src}
            width={logo.width}
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 text-[15px] font-bold uppercase leading-none tracking-normal lg:flex"
        >
          {links.map((item, index) => (
            <div
              className="group relative"
              key={`${item.label}-${item.href}-${index}`}
            >
              {item.href === "#" && item.items?.length ? (
                <button
                  className="flex h-11 items-center gap-1.5 transition hover:text-[#CFFE18]"
                  type="button"
                >
                  {item.label}
                  <FiChevronDown
                    className="size-4 stroke-[2.25]"
                    aria-hidden="true"
                  />
                </button>
              ) : (
                <Link
                  className="flex h-11 items-center gap-1.5 transition hover:text-[#CFFE18]"
                  href={item.href}
                >
                  {item.label === "What We Do" ? "WHAT WE DO" : item.label}
                  {item.items?.length ? (
                    <FiChevronDown
                      className="size-4 stroke-[2.25]"
                      aria-hidden="true"
                    />
                  ) : null}
                </Link>
              )}

              {item.items?.length ? (
                <div className="invisible absolute left-0 top-full z-20 w-56 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="rounded-lg border border-black/5 bg-white p-2 shadow-xl">
                    {item.items.map((child, childIndex) => (
                      <Link
                        className="block rounded-md px-3 py-2 text-sm text-slate-700 transition hover:bg-[#CFFE18]/30 hover:text-[#0B3D25]"
                        href={child.href}
                        key={`${child.label}-${child.href}-${childIndex}`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            aria-label="Search"
            className="flex size-11 items-center justify-center rounded-full text-white transition hover:text-[#CFFE18]"
            type="button"
          >
            <FiSearch className="size-8 stroke-[1.8]" aria-hidden="true" />
          </button>
          <Link
            href="/contact-us"
            className="flex h-[46px] items-center rounded-full px-7 text-[15px] font-bold uppercase leading-none text-white shadow-sm transition hover:brightness-95 sm:px-8"
            style={{ backgroundColor: brandColors.brightRed }}
          >
            CONTACT US
          </Link>
        </div>
      </div>
    </header>
  );
}
