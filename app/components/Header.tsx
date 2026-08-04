import Image from "next/image";
import Link from "next/link";
import { FiChevronDown, FiSearch } from "react-icons/fi";
import { brandColors, navigationLinks } from "../data/site";

export function Header() {
  return (
    <header
      className="border-b border-white/10 font-block"
      style={{ backgroundColor: brandColors.darkGreen }}
    >
      <div className="mx-auto flex min-h-20 w-full max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            alt="ChildFund Cambodia logo"
            className="h-12 w-auto"
            height={48}
            priority
            src="/assets/logo.png"
            width={714}
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 text-sm text-white lg:flex"
        >
          {navigationLinks.map((item) => (
            <div className="group relative" key={item.label}>
              <Link
                className="flex h-11 items-center gap-1 rounded-md px-3 transition hover:bg-white/10"
                href={item.href}
              >
                {item.label}
                {"items" in item ? (
                  <FiChevronDown className="size-4" aria-hidden="true" />
                ) : null}
              </Link>

              {"items" in item ? (
                <div className="invisible absolute left-0 top-full z-20 w-56 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="rounded-lg border border-black/5 bg-white p-2 shadow-xl">
                    {item.items.map((child) => (
                      <Link
                        className="block rounded-md px-3 py-2 text-sm text-slate-700 transition hover:bg-[#CFFE18]/30 hover:text-[#0B3D25]"
                        href={child.href}
                        key={child.label}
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
            className="flex size-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-[#CFFE18] hover:text-[#CFFE18]"
            type="button"
          >
            <FiSearch className="size-5" aria-hidden="true" />
          </button>
          <Link
            href="#contact"
            className="flex h-12 items-center rounded-full px-6 text-sm text-white shadow-sm transition hover:brightness-95"
            style={{ backgroundColor: brandColors.brightRed }}
          >
            Contact Us
          </Link>
        </div>
      </div>
    </header>
  );
}
