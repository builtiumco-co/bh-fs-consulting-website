import type { StockImage } from "@/data/images";
import { ButtonLink } from "@/components/ButtonLink";
import { Eyebrow } from "@/components/SectionHeading";
import { StockPhoto } from "@/components/StockPhoto";

export function PageHero({
  eyebrow,
  title,
  copy,
  image,
  cta = "Request a Consultation",
}: {
  eyebrow: string;
  title: string;
  copy: string;
  image: StockImage;
  cta?: string;
}) {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto grid max-w-[1440px] lg:min-h-[590px] lg:grid-cols-[1.08fr_0.92fr]">
        <div className="flex items-center px-5 py-16 sm:px-8 sm:py-20 lg:px-14 xl:px-24">
          <div className="max-w-2xl animate-enter">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="font-display text-[2.85rem] leading-[1.02] tracking-[-0.025em] text-foreground sm:text-6xl lg:text-[4.25rem]">
              {title}
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              {copy}
            </p>
            <ButtonLink to="/contact" className="mt-8">
              {cta}
            </ButtonLink>
          </div>
        </div>
        <div className="relative min-h-[340px] overflow-hidden sm:min-h-[440px] lg:min-h-full">
          <StockPhoto
            image={image}
            eager
            className="animate-enter-delay"
            sizes="(max-width: 1024px) 100vw, 46vw"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 hidden w-1 bg-accent lg:block"
          />
        </div>
      </div>
    </section>
  );
}
