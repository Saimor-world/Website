import type { Metadata } from "next";
import YoriLanding from "@/components/YoriLanding";

const description = "YORI connects content, messages, collaborations, dates and ideas into one clear working view for creators.";

export const metadata: Metadata = {
  title: "YORI · Creative House – Saimôr",
  description,
  keywords: ["YORI", "Creative House", "Creator Workspace", "Saimôr"],
  robots: { index: false, follow: false },
  alternates: { canonical: "/en/yori" },
  openGraph: {
    title: "YORI · Creative House",
    description,
    url: "/en/yori",
    siteName: "YORI",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "YORI · Creative House",
    description,
  },
};

export default function YoriPage() {
  return <YoriLanding locale="en" />;
}
