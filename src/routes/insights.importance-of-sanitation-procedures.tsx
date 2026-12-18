import { createFileRoute } from "@tanstack/react-router";

import { ArticlePage } from "@/components/ArticlePage";
import { sanitationArticle } from "@/data/insights";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/insights/importance-of-sanitation-procedures")({
  head: () =>
    pageHead({
      title: "Why Written Sanitation Procedures Matter | BH FS Consulting",
      description:
        "Learn how SSOPs, master sanitation schedules, clear responsibilities, training, verification and review support consistent sanitation programs.",
      path: "/insights/importance-of-sanitation-procedures",
      type: "article",
    }),
  component: () => <ArticlePage article={sanitationArticle} />,
});
