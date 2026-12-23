import type { Metadata } from "next";
import YoriLanding from "@/components/YoriLanding";

const description = "YORI connects content, messages, collaborations, dates and ideas into one clear working view for creators.";

const image = { url: "/brand/evolution/share-yori.jpg", width: 1200, height: 630, alt: "A warm creative atelier opening onto a garden" };

export const metadata: Metadata = {
  title: "YORI: Creator OS",
  description,
  keywords: ["YORI", "Creator OS", "Creator Workspace", "Saimôr"],
  robots: { index: false, follow: false },
  alternates: { canonical: "/en/yori" },
  openGraph: {
    title: "YORI: Creator OS",
    description,
    url: "/en/yori",
    siteName: "YORI",
    locale: "en_US",
    type: "website",
    images: [image],
  },
  twitter: {
    card: "summary_large_image",
    title: "YORI: Creator OS",
    description,
    images: [image],
  },
};

export default function YoriPage() {
  return <YoriLanding locale="en" />;
}
