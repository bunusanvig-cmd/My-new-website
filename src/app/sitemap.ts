import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { blogPosts } from "@/data/blog";
import { site } from "@/constants/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  return [
    "",
    "/about",
    "/services",
    "/portfolio",
    "/blog",
    "/contact",
    "/book-consultation",
    "/privacy-policy",
    "/terms",
    ...services.map((service) => `/services/${service.slug}`),
    ...blogPosts.map((post) => `/blog/${post.slug}`)
  ].map((path) => ({ url: `${base}${path}`, lastModified: new Date() }));
}
