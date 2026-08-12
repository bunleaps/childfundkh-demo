import type { Metadata } from "next";
import localFont from "next/font/local";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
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

export const metadata: Metadata = {
  title: "ChildFund Cambodia",
  description: "A clean starting point for the ChildFund Cambodia website.",
};

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${childFundSans.variable} ${childFundBlock.variable} ${childFundBlockRandom2.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-stone-50 font-sans text-slate-950">
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
