import { GraduationCap, ShieldCheck } from "lucide-react";

import { ButtonLink } from "@/components/ButtonLink";
import { Eyebrow } from "@/components/SectionHeading";
import { StockPhoto } from "@/components/StockPhoto";
import { images } from "@/data/images";

export function FounderFeature({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
      <div className="relative mx-auto w-full max-w-md lg:mx-0">
        <div className="aspect-[4/5] overflow-hidden rounded-sm bg-muted">
          <StockPhoto
            image={images.stockExecutive}
            className="object-[center_22%]"
            sizes="(max-width: 1024px) 90vw, 36vw"
          />
        </div>
        <div className="absolute right-0 bottom-0 left-0 bg-foreground/90 px-5 py-3 text-xs font-medium tracking-wide text-background">
          Temporary stock portrait — not Dr. B. Hagens
        </div>
        <div
          aria-hidden="true"
          className="absolute -top-4 -left-4 -z-10 h-28 w-28 border-t border-l border-accent"
        />
      </div>
      <div>
        <Eyebrow>{detailed ? "FOUNDER & FOOD SCIENTIST" : "LEADERSHIP WITH PURPOSE"}</Eyebrow>
        <h2 className="font-display text-4xl leading-[1.08] tracking-[-0.02em] sm:text-5xl">
          {detailed ? "Dr. B. Hagens" : "Meet Dr. B. Hagens"}
        </h2>
        <p className="mt-6 text-lg leading-8 text-foreground">
          {detailed
            ? "Dr. B. Hagens brings a combination of academic expertise, professional experience and military service to BH FS Consulting."
            : "BH FS Consulting is led by Dr. B. Hagens, a retired U.S. Army veteran and food scientist with more than 26 years of experience in food safety and quality assurance."}
        </p>
        <p className="mt-4 leading-7 text-muted-foreground">
          She holds a PhD in Food Science and Technology from the University of Maryland Eastern
          Shore. Today, she brings that dedication to helping businesses strengthen food safety
          practices and maintain healthier environments.
        </p>
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          <div className="flex gap-3 border-t border-border pt-4">
            <GraduationCap aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent" />
            <p className="text-sm leading-6">
              <strong className="block text-foreground">PhD food scientist</strong>
              <span className="text-muted-foreground">Food Science & Technology</span>
            </p>
          </div>
          <div className="flex gap-3 border-t border-border pt-4">
            <ShieldCheck aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent" />
            <p className="text-sm leading-6">
              <strong className="block text-foreground">Retired U.S. Army veteran</strong>
              <span className="text-muted-foreground">Veteran-owned business</span>
            </p>
          </div>
        </div>
        {!detailed && (
          <ButtonLink to="/about" variant="outline" className="mt-8">
            Learn More About Us
          </ButtonLink>
        )}
      </div>
    </div>
  );
}
