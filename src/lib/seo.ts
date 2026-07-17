import type { Metadata } from "next";
import { site } from "@/constants/site";

export function createMetadata(title: string, description = site.description): Metadata {
  return {
    title: `${title} | ${site.name}`,
    description,
    metadataBase: new URL(site.url),
    alternates: { canonical: "/" },
    openGraph: {
      title,
      description,
      type: "website",
      siteName: site.name
    },
    twitter: {
      card: "summary_large_image",
      title,
      description
    }
  };
}
