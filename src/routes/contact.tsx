import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, ShieldCheck } from "lucide-react";

import { EnquiryForm } from "@/components/EnquiryForm";
import { Eyebrow } from "@/components/SectionHeading";
import { email, phoneDisplay, phoneHref } from "@/data/site";
import { breadcrumbSchema, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead({
      title: "Contact BH FS Consulting | Request a Consultation",
      description:
        "Contact BH FS Consulting for professional food safety consulting, HACCP support, SQF certification assistance and commercial sanitation services.",
      path: "/contact",
      schema: [
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]),
      ],
    }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <section className="border-b border-border bg-secondary/45 px-5 py-16 sm:px-8 sm:py-24 lg:px-14 xl:px-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <div>
            <Eyebrow>CONTACT BH FS CONSULTING</Eyebrow>
            <h1 className="max-w-3xl font-display text-6xl leading-[1.02] tracking-[-0.025em] sm:text-7xl">
              Let’s Talk About Your Business.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground">
              Contact BH FS Consulting to discuss your food safety consulting, HACCP planning, SQF
              certification support or commercial sanitation requirements.
            </p>
          </div>
          <div className="border-t-2 border-accent pt-6 lg:pb-2">
            <p className="text-xs font-bold tracking-[0.16em] text-muted-foreground uppercase">
              Prefer to reach us directly?
            </p>
            <div className="mt-5 space-y-4">
              <a
                href={phoneHref}
                className="group flex items-center gap-4 text-lg font-semibold text-primary"
              >
                <span className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors group-hover:bg-accent">
                  <Phone aria-hidden="true" className="size-4" />
                </span>
                {phoneDisplay}
              </a>
              <a
                href={`mailto:${email}`}
                className="group flex items-center gap-4 text-lg font-semibold text-primary"
              >
                <span className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors group-hover:bg-accent">
                  <Mail aria-hidden="true" className="size-4" />
                </span>
                {email}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-14 xl:px-20">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <aside>
            <p className="text-xs font-bold tracking-[0.18em] text-accent uppercase">
              A SIMPLE FIRST STEP
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight">
              A conversation about your operation.
            </h2>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              Share as much as you can about your business, facility and requirements. This helps
              make the initial conversation more useful.
            </p>
            <div className="mt-8 flex gap-4 border-t border-border pt-6">
              <ShieldCheck
                aria-hidden="true"
                className="mt-1 size-6 shrink-0 text-primary"
                strokeWidth={1.6}
              />
              <div>
                <h3 className="font-display text-xl">Your requirements come first.</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Services are discussed in relation to your situation. No generic package or
                  one-size-fits-all promise.
                </p>
              </div>
            </div>
          </aside>
          <div className="rounded-sm border border-border bg-card p-6 shadow-sm sm:p-9 lg:p-11">
            <h2 className="font-display text-4xl">How Can We Help You?</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Fields marked <span className="text-accent">*</span> are required.
            </p>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
