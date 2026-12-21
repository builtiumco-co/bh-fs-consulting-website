export const SITE_URL = "https://bridgh.net";
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const PERSON_ID = `${SITE_URL}/#dr-b-hagens-akinde`;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "BH FS Consulting Services LLC",
  alternateName: "BH FS Consulting",
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.png`,
  email: "bhfs@bridgh.net",
  telephone: "+1-667-855-9947",
  description:
    "Professional food safety consulting and janitorial sanitation services from BH FS Consulting.",
  founder: { "@id": PERSON_ID },
};

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Dr. B. Hagens-Akinde",
  url: `${SITE_URL}/about`,
  jobTitle: "Founder and Food Scientist",
  description:
    "Retired U.S. Army veteran and food scientist with over 26 years of food safety and quality assurance experience.",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Maryland Eastern Shore",
  },
  worksFor: { "@id": ORGANIZATION_ID },
  knowsAbout: [
    "Food safety",
    "HACCP",
    "SQF certification",
    "Food quality assurance",
    "Commercial sanitation",
  ],
};

export function serviceSchema({
  name,
  description,
  path,
  services,
}: {
  name: string;
  description: string;
  path: string;
  services: readonly string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}${path}#service`,
    name,
    description,
    url: `${SITE_URL}${path}`,
    provider: { "@id": ORGANIZATION_ID },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name,
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service,
        },
      })),
    },
  };
}

export function breadcrumbSchema(items: ReadonlyArray<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function articleSchema({
  title,
  description,
  path,
  image,
  section,
}: {
  title: string;
  description: string;
  path: string;
  image: string;
  section: string;
}) {
  const imageUrl = image.startsWith("http") ? image : `${SITE_URL}${image}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    image: imageUrl,
    articleSection: section,
    mainEntityOfPage: `${SITE_URL}${path}`,
    author: { "@id": PERSON_ID },
    publisher: { "@id": ORGANIZATION_ID },
  };
}

type PageMetadata = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  schema?: readonly object[];
};

export function pageHead({
  title,
  description,
  path,
  type = "website",
  schema = [],
}: PageMetadata) {
  const canonical = `${SITE_URL}${path}`;
  const ogImage = `${SITE_URL}/og-image.png`;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: canonical },
      { property: "og:image", content: ogImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "BH FS Consulting - Food Safety & Sanitation" },
      { property: "og:locale", content: "en_US" },
      { property: "og:site_name", content: "BH FS Consulting" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: ogImage },
      { name: "twitter:image:alt", content: "BH FS Consulting - Food Safety & Sanitation" },
    ],
    links: [{ rel: "canonical", href: canonical }],
    scripts: schema.map((data) => ({
      type: "application/ld+json",
      children: JSON.stringify(data),
    })),
  };
}
