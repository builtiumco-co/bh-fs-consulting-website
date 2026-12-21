import { createFileRoute } from "@tanstack/react-router";

import { ArticlePage } from "@/components/ArticlePage";
import { sqfArticle } from "@/data/insights";
import { articleSchema, breadcrumbSchema, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/insights/sqf-certification-preparation")({
  head: () =>
    pageHead({
      title: "Preparing for SQF Certification: A Business Guide | BH FS",
      description:
        "Discover how food businesses can prepare for SQF certification through food safety systems, documented procedures, employee training and gap assessments.",
      path: "/insights/sqf-certification-preparation",
      type: "article",
      schema: [
        articleSchema({
          title: sqfArticle.title,
          description:
            "Discover how food businesses can prepare for SQF certification through food safety systems, documented procedures, employee training and gap assessments.",
          path: "/insights/sqf-certification-preparation",
          image: sqfArticle.image.src,
          section: "Compliance",
        }),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
          {
            name: "SQF Certification Preparation",
            path: "/insights/sqf-certification-preparation",
          },
        ]),
      ],
    }),
  component: () => <ArticlePage article={sqfArticle} />,
});
