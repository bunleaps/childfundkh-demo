import type { Metadata } from "next";
import localFont from "next/font/local";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { SiteSettingsProvider } from "../components/SiteSettingsProvider";
import { getSiteSettings } from "../data/site-settings";
import "../globals.css";

const childFundSans = localFont({
  variable: "--font-childfund-sans",
  src: [
    {
      path: "../../public/assets/fonts/ChildFund Sans/OTF/ChildFundSans-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/ChildFund Sans/OTF/ChildFundSans-Italic.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../../public/assets/fonts/ChildFund Sans/OTF/ChildFundSans-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/ChildFund Sans/OTF/ChildFundSans-Semibold.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/assets/fonts/ChildFund Sans/OTF/ChildFundSans-Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
});

const childFundBlock = localFont({
  variable: "--font-childfund-block",
  src: "../../public/assets/fonts/ChildFund Block/ChildFundBlock-Regular.otf",
});

const childFundBlockRandom2 = localFont({
  variable: "--font-childfund-block-random-2",
  src: "../../public/assets/fonts/ChildFund Block/ChildFundBlockRandom2-Regular.otf",
});

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();

  return {
    title: settings.title,
    description: settings.footerDescription,
  };
}

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();

  return (
    <html
      lang="en"
      className={`${childFundSans.variable} ${childFundBlock.variable} ${childFundBlockRandom2.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-stone-50 font-sans text-slate-950">
        <SiteSettingsProvider settings={settings}>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </SiteSettingsProvider>
      </body>
    </html>
  );
}
