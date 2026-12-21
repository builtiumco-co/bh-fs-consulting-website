import { Link } from "@tanstack/react-router";
import { ArrowLeft, Clock } from "lucide-react";

import { ArticleCard } from "@/components/ArticleCard";
import { ButtonLink } from "@/components/ButtonLink";
import { ConsultationCta } from "@/components/ConsultationCta";
import { StockPhoto } from "@/components/StockPhoto";
import { articles, type Article } from "@/data/insights";

export function ArticlePage({ article }: { article: Article }) {
  const related = articles.filter((item) => item.slug !== article.slug);
  const serviceLink =
    article.category === "Sanitation"
      ? {
          to: "/janitorial-sanitation" as const,
          label: "commercial sanitation services",
        }
      : {
          to: "/food-safety" as const,
          label: "food safety consulting services",
        };

  return (
    <>
      <article>
        <header className="px-5 pt-12 pb-14 sm:px-8 sm:pt-16 sm:pb-20 lg:px-14 xl:px-20">
          <div className="mx-auto max-w-6xl">
            <Link
              to="/insights"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-accent"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              Back to Insights
            </Link>
            <div className="mt-12 max-w-5xl">
              <div className="flex flex-wrap items-center gap-4 text-xs font-bold tracking-[0.16em] text-accent uppercase">
                <span>{article.category}</span>
                <span aria-hidden="true" className="h-px w-8 bg-accent" />
                <span>BH FS Consulting</span>
              </div>
              <h1 className="mt-6 font-display text-[2.7rem] leading-[1.06] tracking-[-0.025em] sm:text-6xl lg:text-7xl">
                {article.title}
              </h1>
              <p className="mt-7 max-w-3xl text-lg leading-8 text-muted-foreground">
                {article.excerpt}
              </p>
              <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                <Clock aria-hidden="true" className="size-4" />
                {article.readTime} minute read <span aria-hidden="true">•</span> Practical guidance
              </p>
            </div>
          </div>
        </header>
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 xl:px-20">
          <div className="aspect-[16/8] max-h-[680px] overflow-hidden rounded-sm">
            <StockPhoto image={article.image} eager sizes="100vw" />
          </div>
        </div>
        <div className="px-5 py-16 sm:px-8 sm:py-20 lg:px-14 xl:px-20">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[240px_minmax(0,700px)] lg:justify-between">
            <aside className="lg:sticky lg:top-44 lg:self-start" aria-label="On this page">
              <h2 className="text-xs font-bold tracking-[0.16em] text-muted-foreground uppercase">
                On this page
              </h2>
              <ol className="mt-5 space-y-3 border-l border-border pl-5">
                {article.sections.map((section, index) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-sm leading-6 text-muted-foreground transition-colors hover:text-accent"
                    >
                      <span className="mr-2 text-xs text-accent">0{index + 1}</span>
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </aside>
            <div className="article-body min-w-0">
              <p className="text-xl leading-9 text-foreground">{article.excerpt}</p>
              {article.sections.map((section) => (
                <section key={section.id} aria-labelledby={section.id}>
                  <h2 id={section.id}>{section.title}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.list && (
                    <ul>
                      {section.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {section.note && <p className="article-note">{section.note}</p>}
                </section>
              ))}
              <div className="mt-14 border-y border-border py-8">
                <p className="text-xs font-bold tracking-[0.16em] text-accent uppercase">
                  Need support with your operation?
                </p>
                <p className="mt-3 font-display text-3xl leading-tight">
                  Bring practical expertise to your next step.
                </p>
                <p className="mt-3 text-base leading-7 text-muted-foreground">
                  BH FS Consulting can discuss your specific food safety, compliance or sanitation
                  requirements.
                </p>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  Explore our{" "}
                  <Link
                    to={serviceLink.to}
                    className="font-semibold text-primary hover:text-accent"
                  >
                    {serviceLink.label}
                  </Link>{" "}
                  for practical support.
                </p>
                <ButtonLink to="/contact" className="mt-6">
                  Request a Consultation
                </ButtonLink>
              </div>
              <p className="text-sm leading-6 text-muted-foreground">
                This article provides general educational information and is not legal or regulatory
                advice. Requirements vary by operation, jurisdiction, product and applicable
                standard.
              </p>
            </div>
          </div>
        </div>
      </article>

      <section className="bg-muted px-5 py-20 sm:px-8 sm:py-24 lg:px-14 xl:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between gap-5">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-accent uppercase">
                CONTINUE READING
              </p>
              <h2 className="mt-3 font-display text-4xl">Related Insights</h2>
            </div>
            <ButtonLink to="/insights" variant="text" className="hidden sm:inline-flex">
              View All
            </ButtonLink>
          </div>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            {related.map((item) => (
              <ArticleCard key={item.slug} article={item} />
            ))}
          </div>
        </div>
      </section>
      <ConsultationCta />
    </>
  );
}
