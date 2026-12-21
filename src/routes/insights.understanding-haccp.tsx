import { createFileRoute } from "@tanstack/react-router";

import { ArticlePage } from "@/components/ArticlePage";
import { haccpArticle } from "@/data/insights";
import { articleSchema, breadcrumbSchema, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/insights/understanding-haccp")({
  head: () =>
    pageHead({
      title: "Understanding HACCP: Food Safety Guide | BH FS",
      description:
        "Learn what HACCP means, how its principles support food safety and why businesses should identify hazards and establish appropriate controls.",
      path: "/insights/understanding-haccp",
      type: "article",
      schema: [
        articleSchema({
          title: haccpArticle.title,
          description:
            "Learn what HACCP means, how its principles support food safety and why businesses should identify hazards and establish appropriate controls.",
          path: "/insights/understanding-haccp",
          image: haccpArticle.image.src,
          section: "Food Safety",
        }),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
          {
            name: "Understanding HACCP",
            path: "/insights/understanding-haccp",
          },
        ]),
      ],
    }),
  component: () => <ArticlePage article={haccpArticle} />,
});
