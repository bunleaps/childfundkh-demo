"use client";

import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaGlobe, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { brandColors, footer } from "../data/site";
import { useSiteSettings } from "./SiteSettingsProvider";

const socialIcons = {
  facebook: FaFacebookF,
  linkedin: FaLinkedinIn,
  youtube: FaYoutube,
};

export function Footer() {
  const siteSettings = useSiteSettings();
  const footerLogo = siteSettings?.footerLogo || footer.logo;
  const socialLinks = siteSettings?.socialLinks?.length
    ? siteSettings.socialLinks
    : footer.socialLinks;
  const contactLinks = siteSettings?.contactChannels?.length
    ? siteSettings.footerContactLinks
    : footer.contact.map((item) => ({
        label: `${item.label}: ${item.value}`,
        href: item.href,
      }));
  const footerColumns = siteSettings?.footerColumns?.length
    ? siteSettings.footerColumns
    : footer.columns;

  return (
    <footer
      className="font-childfund-sans text-white"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-6 lg:px-8">
        <Image
          alt={footerLogo.alt}
          className="h-auto w-36"
          height={footerLogo.height}
          src={footerLogo.src}
          width={footerLogo.width}
        />

        <div className="mt-6 flex items-center gap-3">
          {socialLinks.map((link, index) => {
            const Icon =
              socialIcons[link.label.toLowerCase() as keyof typeof socialIcons] ||
              FaGlobe;

            return (
              <Link
                aria-label={link.label}
                className="flex size-5 items-center justify-center rounded bg-white text-[#0B3D25] transition hover:opacity-80"
                href={link.href}
                key={`${link.label}-${link.href}-${index}`}
              >
                <Icon aria-hidden="true" className="size-3.5" />
              </Link>
            );
          })}
        </div>

        <div className="my-8 h-px w-full bg-white/70" />

        <div className="grid gap-12 lg:grid-cols-[1.15fr_1.55fr]">
          <div className="max-w-md text-sm leading-snug">
            <p>{siteSettings?.footerDescription || footer.description}</p>

            <p className="mt-8">
              Address: {siteSettings?.address || footer.address}
            </p>

            <div className="mt-8 space-y-1">
              {contactLinks.map((item, index) => (
                <p key={`${item.label}-${item.href}-${index}`}>
                  <Link className="hover:underline" href={item.href}>
                    {item.label}
                  </Link>
                </p>
              ))}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {footerColumns.map((column, columnIndex) => (
              <div key={`${column.title}-${columnIndex}`}>
                <p className="text-sm font-bold">{column.title}</p>
                <div className="mt-4 flex flex-col gap-3 text-sm">
                  {column.links.map((link, linkIndex) => (
                    <Link
                      className="w-fit transition hover:text-[#CFFE18]"
                      href={link.href}
                      key={`${link.label}-${link.href}-${linkIndex}`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
