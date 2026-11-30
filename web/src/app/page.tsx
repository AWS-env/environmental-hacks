import type { Metadata } from "next";
import LandingPage from "./LandingPage";

const siteUrl = "https://main.dz3ac51z9uzpr.amplifyapp.com/";
const title = "EcoAudit | What does your code cost the planet?";
const description =
  "EcoAudit is a read-only software sustainability auditor that finds compute waste and reports energy, carbon emissions, and water impacts.";
const imageAlt = "EcoAudit thumbnail asking “What does your code cost the planet?”";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "EcoAudit",
    title,
    description,
    images: [
      {
        url: "/ecoaudit-open-graph.jpg",
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{ url: "/ecoaudit-x-card.jpg", alt: imageAlt }],
  },
};

export default function Page() {
  return <LandingPage />;
}
