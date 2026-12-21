import { createFileRoute } from "@tanstack/react-router";

import { ArticleCard } from "@/components/ArticleCard";
import { ConsultationCta } from "@/components/ConsultationCta";
import { Eyebrow, SectionHeading } from "@/components/SectionHeading";
import { StockPhoto } from "@/components/StockPhoto";
import { images } from "@/data/images";
import { articles } from "@/data/insights";
import { breadcrumbSchema, pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

const categories = ["All", "Food Safety", "Compliance", "Sanitation"] as const;

type InsightsSearch = { category?: string };

export const Route = createFileRoute("/insights/")({
  validateSearch: (search): InsightsSearch => {
    const value = search["category"];
    return typeof value === "string" && categories.includes(value as (typeof categories)[number])
      ? { category: value }
      : {};
  },
  head: () =>
    pageHead({
      title: "Food Safety & Sanitation Resources | BH FS Consulting",
      description:
        "Explore practical food safety, HACCP, SQF certification and commercial sanitation insights from BH FS Consulting.",
      path: "/insights",
      schema: [
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
        ]),
      ],
    }),
  component: InsightsPage,
});

function InsightsPage() {
  const { category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const activeCategory = category ?? "All";
  const filtered =
    activeCategory === "All"
      ? articles
      : articles.filter((article) => article.category === activeCategory);
  const featured = filtered[0];
  const remaining = filtered.slice(1);

  return (
    <>
      <section className="border-b border-border px-5 py-16 sm:px-8 sm:py-24 lg:px-14 xl:px-20">
        <div className="mx-auto max-w-7xl">
          <Eyebrow>KNOWLEDGE & RESOURCES</Eyebrow>
          <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
            <h1 className="max-w-4xl font-display text-5xl leading-[1.03] tracking-[-0.025em] sm:text-7xl">
              Knowledge That Supports Safer Businesses.
            </h1>
            <p className="max-w-xl text-base leading-8 text-muted-foreground lg:pb-2">
              Explore useful information and educational resources covering food safety systems,
              HACCP planning, SQF certification preparation, sanitation procedures and commercial
              hygiene practices.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 sm:py-20 lg:px-14 xl:px-20">
        <div className="mx-auto max-w-7xl">
          <div
            className="mb-12 flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter articles by category"
          >
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={activeCategory === item}
                onClick={() =>
                  navigate({
                    to: ".",
                    search: item === "All" ? {} : { category: item },
                    replace: true,
                  })
                }
                className={cn(
                  "min-h-11 rounded-full border px-5 py-2 text-sm font-semibold transition-colors",
                  activeCategory === item
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-transparent text-muted-foreground hover:border-primary hover:text-primary",
                )}
              >
                {item}
              </button>
            ))}
            <span className="ml-auto hidden text-xs text-muted-foreground sm:block">
              {filtered.length} {filtered.length === 1 ? "article" : "articles"}
            </span>
          </div>

          {featured && (
            <div className="space-y-14">
              <ArticleCard article={featured} featured={activeCategory === "All"} />
              {remaining.length > 0 && (
                <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
                  {remaining.map((article) => (
                    <ArticleCard key={article.slug} article={article} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-8 sm:pb-28 lg:px-14 xl:px-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="FOOD SAFETY IN PRACTICE"
            title="Ingredients, Processes and Risk."
            copy="Understanding the foods and production environments behind everyday safety decisions."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="overflow-hidden rounded-sm border border-border bg-card">
              <div className="aspect-[16/9] overflow-hidden">
                <StockPhoto image={images.peanuts} />
              </div>
              <p className="p-5 text-sm font-semibold">Peanuts and allergen awareness</p>
            </article>
            <article className="overflow-hidden rounded-sm border border-border bg-card">
              <div className="aspect-[16/9] overflow-hidden">
                <StockPhoto image={images.foodProduction} />
              </div>
              <p className="p-5 text-sm font-semibold">Vegetables and processing controls</p>
            </article>
          </div>
        </div>
      </section>

      <section className="mx-5 mb-20 border-y border-border py-10 sm:mx-8 lg:mx-14 xl:mx-20">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <p className="font-display text-3xl leading-tight">
            Have a question about your own operation?
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
            General information is a starting point. A conversation can help clarify the
            requirements and services relevant to your business.
          </p>
        </div>
      </section>
      <ConsultationCta />
    </>
  );
}
