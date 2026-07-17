import { site } from "@/constants/site";

export function SeoSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Dharmendra Kumar Maurya",
    jobTitle: "AI Marketing Expert & Consultant",
    email: site.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Butwal",
      addressCountry: "Nepal"
    }
  };
  return <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
