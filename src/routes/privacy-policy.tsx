import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/LegalPage";
import { privacyPolicy } from "@/data/legal";
import { breadcrumbSchema, organizationSchema, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    pageHead({
      title: "Privacy Policy | BH FS Consulting Services LLC",
      description:
        "Read the Privacy Policy for BH FS Consulting Services LLC, explaining how website enquiries and technical information are collected, used, and protected.",
      path: "/privacy-policy",
      schema: [
        organizationSchema,
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ]),
      ],
    }),
  component: () => <LegalPage document={privacyPolicy} />,
});
