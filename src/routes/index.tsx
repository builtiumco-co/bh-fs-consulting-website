import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  Check,
  ClipboardCheck,
  Factory,
  HeartHandshake,
  Microscope,
  ShieldCheck,
  UtensilsCrossed,
  Warehouse,
} from "lucide-react";

import { ButtonLink } from "@/components/ButtonLink";
import { ConsultationCta } from "@/components/ConsultationCta";
import { FaqSection } from "@/components/FaqSection";
import { FounderFeature } from "@/components/FounderFeature";
import { Eyebrow, SectionHeading } from "@/components/SectionHeading";
import { StockPhoto } from "@/components/StockPhoto";
import { generalFaqs } from "@/data/faqs";
import { images, vsbeSeal } from "@/data/images";
import {
  audiences,
  foodSafetyServices,
  sanitationServices,
  trustPoints,
  vsbeCredential,
} from "@/data/site";
import { organizationSchema, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "Food Safety Consulting & Sanitation Services | BH FS",
      description:
        "BH FS Consulting provides food safety consulting, HACCP support, SQF certification assistance and professional commercial sanitation services.",
      path: "/",
      schema: [organizationSchema],
    }),
  component: HomePage,
});

const reasons = [
  {
    icon: Microscope,
    title: "Scientific Expertise",
    copy: "Led by a PhD food scientist with over 26 years of experience in food safety and quality assurance.",
  },
  {
    icon: ClipboardCheck,
    title: "A Disciplined Approach",
    copy: "We bring attention to detail, professional discipline and a commitment to doing things properly.",
  },
  {
    icon: ShieldCheck,
    title: "Practical Solutions",
    copy: "Our services are considered around the needs of your business, facility and operational requirements.",
  },
  {
    icon: HeartHandshake,
    title: "Commitment to Community",
    copy: "As a veteran-owned business, we believe safer food and cleaner environments contribute to stronger communities.",
  },
] as const;

const audienceIcons = [
  Factory,
  UtensilsCrossed,
  UtensilsCrossed,
  Building2,
  Building2,
  Warehouse,
] as const;

function HomePage() {
  return (
    <>
      <section className="overflow-hidden border-b border-border">
        <div className="mx-auto grid max-w-[1440px] lg:min-h-[650px] lg:grid-cols-[1.08fr_0.92fr]">
          <div className="relative flex items-center px-5 py-16 sm:px-8 sm:py-20 lg:px-14 xl:px-20">
            <div className="relative z-10 max-w-3xl animate-enter">
              <Eyebrow>FOOD SAFETY & SANITATION EXPERTISE</Eyebrow>
              <h1 className="font-display text-[3.25rem] leading-[0.99] tracking-[-0.03em] text-foreground sm:text-7xl lg:text-[5rem] xl:text-[5.5rem]">
                Protecting People.
                <br />
                <em className="font-normal text-accent">Strengthening Businesses.</em>
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                BH FS Consulting provides expert food safety consulting and professional sanitation
                services to help businesses maintain safer food practices, cleaner facilities and
                stronger operational standards. With over 26 years of experience and a foundation in
                food science, we bring knowledge and discipline to every engagement.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <ButtonLink to="/contact">Request a Consultation</ButtonLink>
                <ButtonLink to="/food-safety" variant="outline">
                  Explore Our Services
                </ButtonLink>
              </div>
            </div>
            <span
              aria-hidden="true"
              className="absolute bottom-8 left-5 h-px w-16 bg-accent/60 sm:left-8 lg:left-14 xl:left-20"
            />
          </div>
          <div className="relative min-h-[420px] overflow-hidden sm:min-h-[560px] lg:min-h-full">
            <StockPhoto
              image={images.poultryProcessing}
              eager
              className="animate-enter-delay object-[50%_center]"
              sizes="(max-width: 1024px) 100vw, 46vw"
            />
            <div className="absolute right-5 bottom-5 left-5 max-w-sm border-l-4 border-accent bg-background/95 p-5 shadow-xl backdrop-blur sm:right-8 sm:bottom-8 sm:left-auto sm:p-6">
              <p className="font-display text-2xl text-primary">Science. Service. Standards.</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Professional guidance grounded in food science and real-world quality assurance
                experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Experience and credentials"
        className="bg-primary text-primary-foreground"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 px-5 sm:px-8 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto] lg:px-14 xl:px-20">
          {trustPoints.map((point, index) => (
            <div
              key={point.label}
              className={`py-7 sm:py-8 ${index % 2 === 0 ? "border-r border-primary-foreground/15 pr-4" : "pl-5"} ${index < 2 ? "border-b border-primary-foreground/15 lg:border-b-0" : ""} ${index === 1 ? "lg:border-r lg:pr-4 lg:pl-7" : ""} ${index === 2 ? "lg:px-7" : ""} ${index === 3 ? "lg:border-r lg:pr-7 lg:pl-7" : ""}`}
            >
              <p className="font-display text-2xl sm:text-3xl">{point.value}</p>
              <p className="mt-1 text-xs leading-5 text-primary-foreground/65 sm:text-sm">
                {point.label}
              </p>
            </div>
          ))}
          <div className="col-span-2 flex items-center gap-4 border-t border-primary-foreground/15 py-6 sm:py-7 lg:col-span-1 lg:border-t-0 lg:py-6 lg:pl-7">
            <img
              src={vsbeSeal.src}
              alt={vsbeSeal.alt}
              width={vsbeSeal.width}
              height={vsbeSeal.height}
              className="size-14 shrink-0 rounded-full bg-white p-0.5 shadow-sm sm:size-16"
            />
            <div>
              <p className="font-display text-xl sm:text-2xl">{vsbeCredential.badgeLabel}</p>
              <p className="mt-0.5 text-xs leading-5 text-primary-foreground/65 sm:text-sm">
                Veteran-Owned Small Business
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-14 xl:px-20">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <Eyebrow>WHY THIS WORK MATTERS</Eyebrow>
            <h2 className="font-display text-4xl leading-[1.08] tracking-[-0.02em] sm:text-5xl">
              Practical Expertise.
              <br />
              Purpose-Driven Service.
            </h2>
          </div>
          <div className="lg:pt-10">
            <p className="text-xl leading-9 text-foreground">
              Food safety and sanitation are essential to protecting consumers, employees and the
              businesses that serve their communities.
            </p>
            <p className="mt-5 leading-8 text-muted-foreground">
              BH FS Consulting Services LLC provides professional food safety consulting and
              janitorial sanitation services. With over 26 years of experience in food safety and
              quality assurance, we help businesses strengthen food safety practices and maintain
              cleaner, safer operating environments.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-muted px-5 py-20 sm:px-8 sm:py-28 lg:px-14 xl:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="HOW WE CAN HELP"
              title="Two Disciplines. One Commitment."
              copy="Expert support for the food safety systems and sanitary environments your business depends on."
            />
            <ButtonLink to="/contact" variant="text" className="self-start md:self-auto">
              Discuss Your Needs
            </ButtonLink>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <article className="group overflow-hidden rounded-sm border border-border bg-card">
              <div className="aspect-[16/8] overflow-hidden">
                <StockPhoto
                  image={images.foodLab}
                  className="transition-transform duration-500 group-hover:scale-[1.025]"
                />
              </div>
              <div className="p-7 sm:p-9">
                <p className="text-xs font-bold tracking-[0.16em] text-accent uppercase">
                  Consulting & Training
                </p>
                <h3 className="mt-3 font-display text-4xl">Food Safety Consulting</h3>
                <p className="mt-4 leading-7 text-muted-foreground">
                  Build stronger food safety systems with professional guidance and support.
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {foodSafetyServices.map((service) => (
                    <li key={service.title} className="flex gap-2 text-sm leading-6">
                      <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
                      {service.title}
                    </li>
                  ))}
                </ul>
                <ButtonLink to="/food-safety" variant="text" className="mt-8">
                  Explore Food Safety Services
                </ButtonLink>
              </div>
            </article>
            <article className="group overflow-hidden rounded-sm bg-primary text-primary-foreground">
              <div className="aspect-[16/8] overflow-hidden">
                <StockPhoto
                  image={images.sanitationTeam}
                  className="object-[center_38%] transition-transform duration-500 group-hover:scale-[1.025]"
                />
              </div>
              <div className="p-7 sm:p-9">
                <p className="text-xs font-bold tracking-[0.16em] text-primary-foreground/60 uppercase">
                  Cleaning & Programs
                </p>
                <h3 className="mt-3 font-display text-4xl">Janitorial & Sanitation</h3>
                <p className="mt-4 leading-7 text-primary-foreground/70">
                  Maintain cleaner facilities through professional cleaning and science-based
                  sanitation programs.
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {sanitationServices.map((service) => (
                    <li
                      key={service.title}
                      className="flex gap-2 text-sm leading-6 text-primary-foreground/90"
                    >
                      <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent-soft" />
                      {service.title}
                    </li>
                  ))}
                </ul>
                <ButtonLink
                  to="/janitorial-sanitation"
                  variant="text"
                  className="mt-8 text-primary-foreground hover:text-accent-soft"
                >
                  Explore Janitorial Services
                </ButtonLink>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-14 xl:px-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="THE BH FS DIFFERENCE"
            title="Experience You Can Depend On."
            copy="Careful thinking, clear procedures and a genuine commitment to the people behind every business."
          />
          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason) => (
              <article key={reason.title} className="border-t-2 border-primary pt-6">
                <reason.icon aria-hidden="true" className="size-6 text-accent" strokeWidth={1.6} />
                <h3 className="mt-6 font-display text-2xl leading-tight">{reason.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{reason.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary/55 px-5 py-20 sm:px-8 sm:py-28 lg:px-14 xl:px-20">
        <div className="mx-auto max-w-7xl">
          <FounderFeature />
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-14 xl:px-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-20">
          <div className="relative aspect-[5/4] overflow-hidden rounded-sm">
            <StockPhoto image={images.commercialKitchen} />
            <p className="absolute bottom-0 left-0 bg-background px-5 py-3 text-xs font-semibold text-muted-foreground">
              Relevant industries, not a client list.
            </p>
          </div>
          <div>
            <SectionHeading
              eyebrow="WHO WE SERVE"
              title="Supporting Businesses That Put Safety First."
              copy="Our services are relevant to a range of food, commercial and operational environments."
            />
            <div className="mt-8 grid gap-x-6 gap-y-5 sm:grid-cols-2">
              {audiences.map((audience, index) => {
                const Icon = audienceIcons[index] ?? Building2;
                return (
                  <div
                    key={audience}
                    className="flex items-center gap-3 border-b border-border pb-4 text-sm font-semibold"
                  >
                    <Icon
                      aria-hidden="true"
                      className="size-5 shrink-0 text-accent"
                      strokeWidth={1.6}
                    />
                    {audience}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card px-5 py-20 sm:px-8 sm:py-24 lg:px-14 xl:px-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="A CLEAR WAY FORWARD" title="Let’s Start With What You Need." />
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {[
              [
                "Tell Us What You Need",
                "Share your business, facility and the challenges you want to address.",
              ],
              [
                "Discuss Your Requirements",
                "We'll discuss your needs and the appropriate services for your situation.",
              ],
              [
                "Plan Your Next Steps",
                "Move forward with a clear understanding of the support required.",
              ],
            ].map(([title, copy], index) => (
              <article key={title} className="relative border-t border-border pt-7">
                <span className="font-display text-5xl text-accent-soft">0{index + 1}</span>
                <h3 className="mt-4 font-display text-2xl">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{copy}</p>
                {index < 2 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="absolute top-8 right-0 hidden size-5 text-border md:block"
                  />
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <FaqSection title="General Questions" faqs={generalFaqs} />

      <ConsultationCta />
    </>
  );
}
