import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/LegalPage";
import { termsOfUse } from "@/data/legal";
import { breadcrumbSchema, organizationSchema, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/terms-of-use")({
  head: () =>
    pageHead({
      title: "Terms of Use | BH FS Consulting Services LLC",
      description:
        "Read the Terms of Use governing access to and use of the BH FS Consulting Services LLC website, educational resources, and enquiry forms.",
      path: "/terms-of-use",
      schema: [
        organizationSchema,
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Terms of Use", path: "/terms-of-use" },
        ]),
      ],
    }),
  component: () => <LegalPage document={termsOfUse} />,
});
