import { Mail, Phone } from "lucide-react";

import { ConsultationCta } from "@/components/ConsultationCta";
import { Eyebrow } from "@/components/SectionHeading";
import type { LegalDocument } from "@/data/legal";
import { email, phoneDisplay, phoneHref } from "@/data/site";

export function LegalPage({ document }: { document: LegalDocument }) {
  return (
    <>
      <section className="border-b border-border bg-secondary/45 px-5 py-16 sm:px-8 sm:py-24 lg:px-14 xl:px-20">
        <div className="mx-auto max-w-4xl">
          <Eyebrow>{document.eyebrow}</Eyebrow>
          <h1 className="font-display text-5xl leading-[1.03] tracking-[-0.025em] sm:text-6xl">
            {document.title}
          </h1>
          <div className="mt-7 flex flex-wrap gap-x-8 gap-y-2 border-t border-border pt-5 text-sm text-muted-foreground">
            <p>
              <strong className="font-semibold text-foreground">{document.entity}</strong>
            </p>
            <p>Effective Date: {document.effectiveDate}</p>
            <p>
              Website:{" "}
              <a
                href={document.website}
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                {document.website}
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-24 lg:px-14 xl:px-20">
        <div className="mx-auto max-w-4xl space-y-12">
          {document.sections.map((section) => (
            <section
              key={section.id}
              aria-labelledby={section.id}
              className="border-b border-border pb-10 last:border-b-0 last:pb-0"
            >
              <h2
                id={section.id}
                className="font-display text-2xl leading-snug text-foreground sm:text-3xl"
              >
                {section.heading}
              </h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-base leading-8 text-muted-foreground">
                  {paragraph}
                </p>
              ))}
              {section.list && (
                <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-7 text-muted-foreground">
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {section.afterList?.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-base leading-8 text-muted-foreground">
                  {paragraph}
                </p>
              ))}
              {section.includeContactBlock && (
                <div className="mt-6 rounded-sm border border-border bg-card p-6 sm:p-8">
                  <p className="font-display text-xl text-foreground">{document.entity}</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Website:{" "}
                    <a
                      href={document.website}
                      className="font-semibold text-primary underline-offset-4 hover:underline"
                    >
                      {document.website}
                    </a>
                  </p>
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:gap-8">
                    <a
                      href={`mailto:${email}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent"
                    >
                      <Mail aria-hidden="true" className="size-4" />
                      {email}
                    </a>
                    <a
                      href={phoneHref}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent"
                    >
                      <Phone aria-hidden="true" className="size-4" />
                      {phoneDisplay}
                    </a>
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>
      </section>

      <ConsultationCta />
    </>
  );
}
