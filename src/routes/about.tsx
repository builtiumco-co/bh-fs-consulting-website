import { createFileRoute } from "@tanstack/react-router";
import { Award, BookOpenCheck, GraduationCap, ShieldCheck } from "lucide-react";

import { ConsultationCta } from "@/components/ConsultationCta";
import { FounderFeature } from "@/components/FounderFeature";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { images, vsbeSeal } from "@/data/images";
import { values, vsbeCredential } from "@/data/site";
import { breadcrumbSchema, organizationSchema, pageHead, personSchema } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title: "About BH FS Consulting | Food Safety Expertise",
      description:
        "Meet Dr. B. Hagens-Akinde, founder of BH FS Consulting, a veteran-owned business led by a food scientist with over 26 years of food safety experience.",
      path: "/about",
      schema: [
        organizationSchema,
        personSchema,
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]),
      ],
    }),
  component: AboutPage,
});

const credentials = [
  { icon: GraduationCap, text: "PhD in Food Science and Technology" },
  { icon: BookOpenCheck, text: "University of Maryland Eastern Shore" },
  { icon: ShieldCheck, text: "Retired U.S. Army veteran" },
  { icon: Award, text: "Over 26 years of food safety and quality assurance experience" },
  { icon: BookOpenCheck, text: "ServSafe Instructor and Proctor" },
] as const;

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT BH FS CONSULTING"
        title="Built on Experience. Driven by Purpose."
        copy="We believe that food safety, professional sanitation and community well-being go hand in hand. BH FS Consulting was established around a commitment to helping businesses protect people and maintain safer environments."
        image={images.commercialKitchen}
        cta="Get in Touch"
      />

      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-14 xl:px-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <SectionHeading eyebrow="OUR STORY" title="Experience That Makes a Difference." />
          <div className="space-y-5 text-lg leading-8 text-muted-foreground lg:pt-10">
            <p>
              BH FS Consulting Services LLC is a veteran-owned business providing food safety
              consulting and professional janitorial and sanitation services. Led by Dr. B.
              Hagens-Akinde, a retired U.S. Army veteran with a PhD in Food Science and Technology
              and over 26 years of food safety and quality assurance experience.
            </p>
            <p>
              The company is led by Dr. B. Hagens-Akinde, a retired U.S. Army veteran and PhD food
              scientist with more than 26 years of experience in food safety and quality assurance.
              She holds a PhD in Food Science and Technology from the University of Maryland Eastern
              Shore.
            </p>
            <p>
              Through BH FS Consulting, she brings together scientific knowledge, professional
              experience and dedication to serving communities.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-secondary/55 px-5 py-20 sm:px-8 sm:py-28 lg:px-14 xl:px-20">
        <div className="mx-auto max-w-7xl">
          <FounderFeature detailed />
          <div className="mt-14 grid gap-4 border-t border-primary/20 pt-10 sm:grid-cols-2 lg:ml-[44%] lg:grid-cols-2">
            {credentials.map((credential) => (
              <div key={credential.text} className="flex items-start gap-3 py-2">
                <credential.icon
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 text-accent"
                  strokeWidth={1.7}
                />
                <p className="text-sm font-semibold leading-6">{credential.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col items-start gap-5 border-t border-primary/15 pt-8 sm:flex-row sm:items-center lg:ml-[44%]">
            <img
              src={vsbeSeal.src}
              alt={vsbeSeal.alt}
              width={vsbeSeal.width}
              height={vsbeSeal.height}
              loading="lazy"
              className="size-20 shrink-0 rounded-full bg-white p-0.5 shadow-sm sm:size-24"
            />
            <div>
              <h3 className="font-display text-2xl text-foreground">{vsbeCredential.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {vsbeCredential.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-14 xl:px-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="WHAT GUIDES US"
            title="Values That Shape the Work."
            copy="Professional standards matter. So does the way we show up for businesses and communities."
          />
          <div className="mt-12 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <article key={value.title} className="bg-card p-7 sm:p-8">
                <span className="font-display text-4xl text-accent-soft">0{index + 1}</span>
                <h3 className="mt-8 font-display text-3xl">{value.title}</h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ConsultationCta
        title="Let’s Talk About What Your Business Needs."
        copy="Connect with BH FS Consulting to discuss your food safety, quality assurance or sanitation requirements."
      />
    </>
  );
}
