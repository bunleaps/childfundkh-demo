import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { brandColors, footer } from "../data/site";

const socialIcons = {
  YouTube: FaYoutube,
  Facebook: FaFacebookF,
  LinkedIn: FaLinkedinIn,
} as const;

export function Footer() {
  return (
    <footer
      className="font-childfund-sans text-white"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-6 lg:px-8">
        <Image
          alt={footer.logo.alt}
          className="h-auto w-36"
          height={footer.logo.height}
          src={footer.logo.src}
          width={footer.logo.width}
        />

        <div className="mt-6 flex items-center gap-3">
          {footer.socialLinks.map((link) => {
            const Icon = socialIcons[link.label];

            return (
              <Link
                aria-label={link.label}
                className="flex size-5 items-center justify-center rounded bg-white text-[#0B3D25] transition hover:opacity-80"
                href={link.href}
                key={link.label}
              >
                <Icon aria-hidden="true" className="size-3.5" />
              </Link>
            );
          })}
        </div>

        <div className="my-8 h-px w-full bg-white/70" />

        <div className="grid gap-12 lg:grid-cols-[1.15fr_1.55fr]">
          <div className="max-w-md text-sm leading-snug">
            <p>{footer.description}</p>

            <p className="mt-8">Address: {footer.address}</p>

            <div className="mt-8 space-y-1">
              {footer.contact.map((item) => (
                <p key={item.label}>
                  {item.label}:{" "}
                  <Link className="hover:underline" href={item.href}>
                    {item.value}
                  </Link>
                </p>
              ))}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {footer.columns.map((column) => (
              <div key={column.title}>
                <p className="text-sm font-bold">{column.title}</p>
                <div className="mt-4 flex flex-col gap-3 text-sm">
                  {column.links.map((link) => (
                    <Link
                      className="w-fit transition hover:text-[#CFFE18]"
                      href={link.href}
                      key={link.label}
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
