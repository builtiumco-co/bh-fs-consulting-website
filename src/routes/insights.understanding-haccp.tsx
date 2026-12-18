import { createFileRoute } from "@tanstack/react-router";

import { ArticlePage } from "@/components/ArticlePage";
import { haccpArticle } from "@/data/insights";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/insights/understanding-haccp")({
  head: () =>
    pageHead({
      title: "Understanding HACCP: A Practical Introduction | BH FS Consulting",
      description:
        "Learn the seven HACCP principles, how hazard analysis supports food safety controls, and why monitoring, verification and records matter.",
      path: "/insights/understanding-haccp",
      type: "article",
    }),
  component: () => <ArticlePage article={haccpArticle} />,
});
