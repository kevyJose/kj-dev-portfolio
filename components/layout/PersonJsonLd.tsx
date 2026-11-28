import { experience } from "@/content/experience";
import { profile } from "@/content/profile";

/** Structured data so search engines understand who the site is about. */
export function PersonJsonLd() {
  const current = experience.find((role) => role.end === "Present");
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: profile.siteUrl,
    jobTitle: profile.headline,
    ...(current ? { worksFor: { "@type": "Organization", name: current.company } } : {}),
    address: { "@type": "PostalAddress", addressLocality: "Brisbane", addressCountry: "AU" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Victoria University of Wellington" },
    sameAs: profile.links.filter((link) => link.kind !== "email").map((link) => link.href),
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output from our own static content; "<" escaped for safety.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
