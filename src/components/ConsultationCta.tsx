import { Phone } from "lucide-react";

import { ButtonLink } from "@/components/ButtonLink";
import { Eyebrow } from "@/components/SectionHeading";
import { phoneDisplay, phoneHref } from "@/data/site";

export function ConsultationCta({
  title = "Your Business Deserves the Right Expertise.",
  copy = "Whether you're looking for food safety consulting, HACCP support or professional sanitation services, let's discuss how BH FS Consulting can help.",
}: {
  title?: string;
  copy?: string;
}) {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-end lg:py-24">
        <div className="max-w-3xl">
          <Eyebrow light>START A CONVERSATION</Eyebrow>
          <h2 className="font-display text-4xl leading-[1.08] tracking-[-0.02em] sm:text-5xl">
            {title}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-primary-foreground/75 sm:text-lg">
            {copy}
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
          <ButtonLink to="/contact" variant="light" className="whitespace-nowrap">
            Request a Consultation
          </ButtonLink>
          <a
            href={phoneHref}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-primary-foreground/35 px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:border-primary-foreground hover:bg-primary-foreground/10"
          >
            <Phone aria-hidden="true" className="size-4" />
            Call {phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
