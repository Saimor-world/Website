import type { Metadata } from "next";
import ReleaseBridge from "@/components/release/ReleaseBridge";

export const metadata: Metadata = {
  title: "SAIMÔR OS & MÔRA",
  description:
    "Erkunde die SAIMÔR-Brücke mit MÔRA, modularen Fenstern und einem interaktiven Beispiel.",
  alternates: { canonical: "/os" },
};

export default function OsPage() {
  return <ReleaseBridge />;
}
