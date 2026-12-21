import { ChevronDown, Mail, Phone } from "lucide-react";
import { useState } from "react";

import { ButtonLink } from "@/components/ButtonLink";
import { SectionHeading } from "@/components/SectionHeading";
import type { FaqItem } from "@/data/faqs";
import { email, phoneDisplay, phoneHref } from "@/data/site";
import { cn } from "@/lib/utils";

type FaqSectionProps = {
  eyebrow?: string;
  title: string;
  copy?: string;
  faqs: readonly FaqItem[];
  surface?: "default" | "muted";
};

export function FaqSection({
  eyebrow = "FREQUENTLY ASKED QUESTIONS",
  title,
  copy = "Find answers to common questions about BH FS Consulting's food safety consulting, HACCP and SQF support, and janitorial and sanitation services.",
  faqs,
  surface = "default",
}: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <section
      className={cn(
        "px-5 py-20 sm:px-8 sm:py-28 lg:px-14 xl:px-20",
        surface === "muted" && "bg-muted",
      )}
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow={eyebrow} title={title} copy={copy} />
            <div className="mt-10 rounded-sm border border-border bg-card p-6 sm:p-8">
              <h3 className="font-display text-2xl text-foreground">Still Have Questions?</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Every business has different requirements. Whether you need support with food safety
                systems, HACCP planning, SQF certification preparation, or professional sanitation
                services, BH FS Consulting is ready to discuss your needs.
              </p>
              <p className="mt-3 text-sm font-semibold text-foreground">
                Let&apos;s discuss how we can support your business.
              </p>
              <div className="mt-5 space-y-2.5 text-sm">
                <a
                  href={phoneHref}
                  className="flex items-center gap-2.5 font-semibold text-primary transition-colors hover:text-accent"
                >
                  <Phone aria-hidden="true" className="size-4 shrink-0" />
                  Call: {phoneDisplay}
                </a>
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-2.5 font-semibold text-primary transition-colors hover:text-accent"
                >
                  <Mail aria-hidden="true" className="size-4 shrink-0" />
                  Email: {email}
                </a>
              </div>
              <ButtonLink to="/contact" className="mt-6">
                Request a Consultation
              </ButtonLink>
            </div>
          </div>

          <div className="border-t border-border">
            {faqs.map((faq) => {
              const isOpen = openId === faq.id;
              const buttonId = `faq-btn-${faq.id}`;
              const panelId = `faq-panel-${faq.id}`;

              return (
                <div key={faq.id} className="border-b border-border">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-accent focus-visible:outline-2"
                    >
                      <span className="font-display text-xl leading-snug text-foreground sm:text-2xl">
                        {faq.question}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          "size-5 shrink-0 text-accent transition-transform duration-200 motion-reduce:transition-none",
                          isOpen && "rotate-180",
                        )}
                      />
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pr-8 text-base leading-7 text-muted-foreground">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
