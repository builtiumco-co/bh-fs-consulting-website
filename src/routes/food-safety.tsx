import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, Check, GraduationCap, ShieldCheck, Star } from "lucide-react";

import { ConsultationCta } from "@/components/ConsultationCta";
import { FaqSection } from "@/components/FaqSection";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceList } from "@/components/ServiceList";
import { StockPhoto } from "@/components/StockPhoto";
import { foodSafetyFaqs } from "@/data/faqs";
import { images } from "@/data/images";
import { foodSafetyServices } from "@/data/site";
import { breadcrumbSchema, pageHead, serviceSchema } from "@/lib/seo";

export const Route = createFileRoute("/food-safety")({
  head: () =>
    pageHead({
      title: "Food Safety Consulting & HACCP Support | BH FS",
      description:
        "Get professional food safety consulting, HACCP plan development, SQF certification support, preventive controls and ServSafe instruction from BH FS Consulting.",
      path: "/food-safety",
      schema: [
        serviceSchema({
          name: "Food Safety Consulting",
          description:
            "Professional food safety consulting, HACCP plan development, SQF certification support, preventive controls and ServSafe instruction.",
          path: "/food-safety",
          services: foodSafetyServices.map((service) => service.title),
        }),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Food Safety Consulting", path: "/food-safety" },
        ]),
      ],
    }),
  component: FoodSafetyPage,
});

const benefits = [
  { icon: Award, text: "Over 26 years of food safety and quality assurance experience" },
  { icon: GraduationCap, text: "PhD-level food science expertise" },
  { icon: Star, text: "ServSafe Instructor and Proctor" },
  { icon: ShieldCheck, text: "Veteran-owned and community-driven" },
  { icon: Check, text: "Professional, practical and detail-oriented approach" },
] as const;

function FoodSafetyPage() {
  return (
    <>
      <PageHero
        eyebrow="FOOD SAFETY CONSULTING"
        title="Stronger Food Safety Starts With the Right Expertise."
        copy="Protect your customers, strengthen your food safety systems and approach compliance with greater confidence. BH FS Consulting provides professional food safety guidance and support to food businesses and manufacturers."
        image={images.vegetableProcessing}
        cta="Discuss Your Food Safety Needs"
      />

      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-14 xl:px-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="A RESPONSIBILITY WORTH GETTING RIGHT"
              title="Food Safety Is More Than a Requirement. It’s a Responsibility."
            />
            <div className="mt-7 space-y-5 leading-8 text-muted-foreground">
              <p>
                BH FS Consulting provides food safety consulting services to help food businesses
                strengthen their food safety systems and operational practices. Services include
                HACCP plan development, SQF certification support, regulatory compliance audits,
                preventive controls and ServSafe instruction and proctoring.
              </p>
              <p>
                Learn more about{" "}
                <Link
                  to="/insights/understanding-haccp"
                  className="font-semibold text-primary hover:text-accent"
                >
                  HACCP planning
                </Link>{" "}
                and{" "}
                <Link
                  to="/insights/sqf-certification-preparation"
                  className="font-semibold text-primary hover:text-accent"
                >
                  SQF certification preparation
                </Link>
                .
              </p>
              <p>
                We combine more than 26 years of food safety and quality assurance experience with a
                practical understanding of day-to-day operations.
              </p>
            </div>
          </div>
          <div className="aspect-[5/4] overflow-hidden rounded-sm">
            <StockPhoto image={images.foodLab} />
          </div>
        </div>
      </section>

      <section className="bg-muted px-5 py-20 sm:px-8 sm:py-28 lg:px-14 xl:px-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="FOOD SAFETY CAPABILITIES"
            title="Support for Stronger Systems."
            copy="From hazard analysis to staff instruction, each service is considered within the context of your products, processes and applicable requirements."
            className="mb-12"
          />
          <ServiceList services={foodSafetyServices} />
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-14 xl:px-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <SectionHeading
            eyebrow="WHY BH FS CONSULTING"
            title="Knowledge You Can Put to Work."
            copy="Experienced guidance, delivered with discipline and an understanding of the practical realities food businesses face."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <div key={benefit.text} className="flex gap-4 border-t border-border pt-5">
                <benefit.icon
                  aria-hidden="true"
                  className="mt-1 size-5 shrink-0 text-accent"
                  strokeWidth={1.7}
                />
                <p className="text-sm font-semibold leading-6">{benefit.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection title="Food Safety Consulting Questions" faqs={foodSafetyFaqs} surface="muted" />

      <ConsultationCta
        title="Let’s Strengthen Your Food Safety Program."
        copy="Whether you need a HACCP plan, support as you prepare for SQF certification or a closer look at your food safety practices, start by telling us what your business needs."
      />
    </>
  );
}
