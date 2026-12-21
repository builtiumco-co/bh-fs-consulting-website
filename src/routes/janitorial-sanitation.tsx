import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, ClipboardList, ScanSearch, SprayCan, Users } from "lucide-react";

import { ConsultationCta } from "@/components/ConsultationCta";
import { FaqSection } from "@/components/FaqSection";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceList } from "@/components/ServiceList";
import { StockPhoto } from "@/components/StockPhoto";
import { sanitationFaqs } from "@/data/faqs";
import { images } from "@/data/images";
import { sanitationServices } from "@/data/site";
import { breadcrumbSchema, pageHead, serviceSchema } from "@/lib/seo";

export const Route = createFileRoute("/janitorial-sanitation")({
  head: () =>
    pageHead({
      title: "Commercial Cleaning & Sanitation Services | BH FS",
      description:
        "Explore commercial cleaning, food facility sanitation, deep cleaning, SSOP development and sanitation training services from BH FS Consulting.",
      path: "/janitorial-sanitation",
      schema: [
        serviceSchema({
          name: "Commercial Cleaning & Sanitation Services",
          description:
            "Commercial cleaning, food facility sanitation, deep cleaning, sanitation program development, verification and staff training.",
          path: "/janitorial-sanitation",
          services: sanitationServices.map((service) => service.title),
        }),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Commercial Sanitation", path: "/janitorial-sanitation" },
        ]),
      ],
    }),
  component: JanitorialPage,
});

const approachPoints = [
  {
    icon: SprayCan,
    title: "Proper cleaning",
    copy: "Methods and activities suited to the surfaces and operational environment.",
  },
  {
    icon: ClipboardList,
    title: "Consistent procedures",
    copy: "Clear instructions, responsibilities and schedules that support repeatable work.",
  },
  {
    icon: ScanSearch,
    title: "Monitoring & review",
    copy: "Appropriate verification activities to help evaluate sanitation effectiveness.",
  },
  {
    icon: Users,
    title: "Staff awareness",
    copy: "Practical understanding of hygiene, chemical handling and individual responsibilities.",
  },
] as const;

function JanitorialPage() {
  return (
    <>
      <PageHero
        eyebrow="PROFESSIONAL CLEANING & SANITATION"
        title="Cleaner Facilities. Safer Environments."
        copy="Professional janitorial and sanitation services designed to support clean, hygienic and well-maintained commercial environments. At BH FS Consulting, we bring the discipline of food safety science into our approach to cleaning and sanitation."
        image={images.sanitationTeam}
        cta="Request a Cleaning Consultation"
      />

      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-14 xl:px-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionHeading
            eyebrow="BEYOND APPEARANCE"
            title="More Than Cleaning. A Commitment to Better Sanitation."
          />
          <div className="space-y-5 leading-8 text-muted-foreground lg:pt-10">
            <p>
              BH FS Consulting offers professional janitorial and sanitation services designed to
              support clean, hygienic and well-maintained commercial environments. Services include
              commercial facility cleaning, food facility sanitation, deep cleaning, sanitation
              program development, verification and staff training.
            </p>
            <p>
              Read{" "}
              <Link
                to="/insights/importance-of-sanitation-procedures"
                className="font-semibold text-primary hover:text-accent"
              >
                why written sanitation procedures matter
              </Link>{" "}
              for guidance on SSOPs, responsibilities and verification.
            </p>
            <p>
              From food processing environments and commercial kitchens to offices and warehouses,
              we consider how each space is used and what consistent cleaning and sanitation should
              look like in practice.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-muted px-5 py-20 sm:px-8 sm:py-28 lg:px-14 xl:px-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="JANITORIAL & SANITATION SERVICES"
            title="A More Disciplined Approach to Clean."
            copy="Professional services and science-informed programs for commercial and food-related environments."
            className="mb-12"
          />
          <ServiceList services={sanitationServices} />
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-14 xl:px-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-20">
          <div className="aspect-[4/3] overflow-hidden rounded-sm">
            <StockPhoto image={images.sanitationDetail} />
          </div>
          <div>
            <SectionHeading
              eyebrow="OUR APPROACH"
              title="Sanitation Designed Around Your Facility."
              copy="We consider your environment, cleaning activities and relevant standards, with attention to the procedures and habits that make a sanitation program workable."
            />
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {approachPoints.map((point) => (
                <div key={point.title} className="border-t border-border pt-5">
                  <point.icon aria-hidden="true" className="size-5 text-accent" strokeWidth={1.7} />
                  <h3 className="mt-4 font-display text-xl">{point.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{point.copy}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 flex items-start gap-2 text-xs leading-5 text-muted-foreground">
              <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
              Service scope and monitoring methods depend on your facility and requirements.
            </p>
          </div>
        </div>
      </section>

      <FaqSection title="Janitorial & Sanitation Questions" faqs={sanitationFaqs} surface="muted" />

      <ConsultationCta
        title="Let’s Create a Cleaner, Safer Environment."
        copy="Tell us about your facility, current cleaning challenges and sanitation needs. We can discuss the services and program support appropriate to your situation."
      />
    </>
  );
}
