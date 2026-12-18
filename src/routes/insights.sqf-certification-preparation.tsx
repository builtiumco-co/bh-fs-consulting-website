import { createFileRoute } from "@tanstack/react-router";

import { ArticlePage } from "@/components/ArticlePage";
import { sqfArticle } from "@/data/insights";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/insights/sqf-certification-preparation")({
  head: () =>
    pageHead({
      title: "Preparing for SQF Certification | BH FS Consulting",
      description:
        "A practical starting framework for SQF preparation: scope, current code review, gap assessment, documentation, staff training and assessment readiness.",
      path: "/insights/sqf-certification-preparation",
      type: "article",
    }),
  component: () => <ArticlePage article={sqfArticle} />,
});
