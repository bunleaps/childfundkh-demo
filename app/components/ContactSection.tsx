"use client";

import Image from "next/image";
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { brandColors, contact } from "../data/site";
import { useSiteSettings } from "./SiteSettingsProvider";

const icons = {
  email: MdEmail,
  phone: FaPhoneAlt,
} as const;

type ContactSectionProps = {
  backgroundColor?: string;
};

export function ContactSection({
  backgroundColor = "white",
}: ContactSectionProps) {
  const siteSettings = useSiteSettings();
  const channels = siteSettings?.contactChannels?.length
    ? siteSettings.contactChannels
    : contact.channels;

  return (
    <section
      id="contact"
      className="px-5 py-10 sm:px-6 lg:px-8"
      style={{ backgroundColor }}
    >
      <div
        className="font-childfund-sans mx-auto max-w-7xl overflow-hidden rounded-t-[22px] text-white"
        style={{
          backgroundColor: brandColors.lightGreen,
          fontFamily:
            "var(--font-childfund-sans), Arial, Helvetica, sans-serif",
        }}
      >
        <div className="grid gap-16 px-8 pb-12 pt-10 sm:px-12 sm:pt-14 lg:grid-cols-[1.25fr_1fr] lg:px-16">
          <p className="max-w-xl text-lg font-normal leading-snug sm:text-2xl">
            {contact.message}
          </p>

          <div className="flex flex-col gap-8 pt-1 text-lg font-medium leading-none sm:text-2xl lg:justify-start">
            {channels.map((channel, index) => {
              const Icon = icons[channel.type];

              return (
                <a
                  className="flex items-center gap-4 transition hover:opacity-80"
                  href={channel.href}
                  key={`${channel.type}-${channel.href}-${index}`}
                >
                  <Icon
                    aria-hidden="true"
                    className="size-8 shrink-0 sm:size-9"
                    style={{ color: brandColors.neonGreen }}
                  />
                  <span>{channel.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-x-0 bottom-0 h-[18%] bg-white" />
          <Image
            alt={contact.graphic.alt}
            className="relative block h-auto w-full"
            height={contact.graphic.height}
            src={contact.graphic.src}
            width={contact.graphic.width}
          />
        </div>
      </div>
    </section>
  );
}
