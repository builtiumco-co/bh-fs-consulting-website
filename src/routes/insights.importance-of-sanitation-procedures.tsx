import { createFileRoute } from "@tanstack/react-router";

import { ArticlePage } from "@/components/ArticlePage";
import { sanitationArticle } from "@/data/insights";
import { articleSchema, breadcrumbSchema, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/insights/importance-of-sanitation-procedures")({
  head: () =>
    pageHead({
      title: "Why Written Sanitation Procedures Matter | BH FS",
      description:
        "Learn how written sanitation procedures, SSOPs, staff responsibilities and verification practices support consistent commercial facility hygiene.",
      path: "/insights/importance-of-sanitation-procedures",
      type: "article",
      schema: [
        articleSchema({
          title: sanitationArticle.title,
          description:
            "Learn how written sanitation procedures, SSOPs, staff responsibilities and verification practices support consistent commercial facility hygiene.",
          path: "/insights/importance-of-sanitation-procedures",
          image: sanitationArticle.image.src,
          section: "Sanitation",
        }),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
          {
            name: "Sanitation Procedures",
            path: "/insights/importance-of-sanitation-procedures",
          },
        ]),
      ],
    }),
  component: () => <ArticlePage article={sanitationArticle} />,
});
