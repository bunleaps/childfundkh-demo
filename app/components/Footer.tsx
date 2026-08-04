import Link from "next/link";
import { brandColors, footerLinks } from "../data/site";

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-white/10 text-white"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-10 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr] lg:px-8">
        <div>
          <p className="text-lg font-semibold">ChildFund Cambodia</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-white/70">
            Building a practical web foundation for sharing programs, stories,
            and ways supporters can help children thrive.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-[#CFFE18]">
            Explore
          </p>
          <div className="mt-3 flex flex-col gap-2 text-sm text-white/70">
            {footerLinks.map((link) => (
              <Link className="hover:text-white" href={link.href} key={link.label}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-[#CFFE18]">
            Contact
          </p>
          <div className="mt-3 space-y-2 text-sm text-white/70">
            <p>Phnom Penh, Cambodia</p>
            <p>hello@childfundkh.org</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-5 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            &copy; {new Date().getFullYear()} ChildFund Cambodia. All rights
            reserved.
          </p>
          <p>Built with care for the next chapter.</p>
        </div>
      </div>
    </footer>
  );
}
