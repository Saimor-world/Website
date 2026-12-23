import type { Metadata } from "next";
import YoriLanding from "@/components/YoriLanding";

const description = "YORI verbindet Content, Nachrichten, Kooperationen, Termine und Ideen zu einer klaren Arbeitslage für Creator.";

const image = { url: "/brand/evolution/share-yori.jpg", width: 1200, height: 630, alt: "Ein warmes Kreativatelier mit Blick in den Garten" };

export const metadata: Metadata = {
  title: "YORI: Creator OS",
  description,
  keywords: ["YORI", "Creator OS", "Creator Workspace", "Saimôr"],
  robots: { index: false, follow: false },
  alternates: { canonical: "/yori" },
  openGraph: {
    title: "YORI: Creator OS",
    description,
    url: "/yori",
    siteName: "YORI",
    locale: "de_DE",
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
  return <YoriLanding locale="de" />;
}
