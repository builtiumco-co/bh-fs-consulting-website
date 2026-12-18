import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Clock } from "lucide-react";

import { StockPhoto } from "@/components/StockPhoto";
import type { Article } from "@/data/insights";

export function ArticleCard({
  article,
  featured = false,
}: {
  article: Article;
  featured?: boolean;
}) {
  return (
    <article
      className={`group ${featured ? "grid overflow-hidden border border-border bg-card md:grid-cols-2" : "flex h-full flex-col border-t border-border pt-5"}`}
    >
      <Link
        to={article.path}
        className={`relative block overflow-hidden ${featured ? "aspect-[4/3] md:aspect-auto md:min-h-[420px]" : "aspect-[16/10]"}`}
        tabIndex={-1}
        aria-hidden="true"
      >
        <StockPhoto
          image={article.image}
          className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.025]"
          sizes={featured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
        />
      </Link>
      <div
        className={
          featured ? "flex flex-col justify-center p-7 sm:p-10" : "flex flex-1 flex-col pt-6"
        }
      >
        <div className="flex items-center gap-4 text-xs font-bold tracking-[0.12em] text-accent uppercase">
          <span>{article.category}</span>
          <span className="flex items-center gap-1.5 font-medium tracking-normal text-muted-foreground normal-case">
            <Clock aria-hidden="true" className="size-3.5" />
            {article.readTime} min read
          </span>
        </div>
        <h2
          className={`mt-4 font-display leading-[1.12] ${featured ? "text-4xl sm:text-5xl" : "text-3xl"}`}
        >
          <Link to={article.path} className="transition-colors group-hover:text-primary">
            {article.title}
          </Link>
        </h2>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">{article.excerpt}</p>
        <Link
          to={article.path}
          className="mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold text-primary transition-colors hover:text-accent"
        >
          Read article{" "}
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </div>
    </article>
  );
}
