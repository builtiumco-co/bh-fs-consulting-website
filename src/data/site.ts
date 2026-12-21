export const phoneDisplay = "667-855-9947";
export const phoneHref = "tel:+16678559947";
export const email = "bhfs@bridgh.net";

export const navigation = [
  { label: "Home", to: "/" },
  { label: "Food Safety", to: "/food-safety" },
  { label: "Janitorial & Sanitation", to: "/janitorial-sanitation" },
  { label: "About", to: "/about" },
  { label: "Insights", to: "/insights" },
] as const;

export const trustPoints = [
  { value: "26+", label: "Years of Experience" },
  { value: "PhD", label: "Food Science & Technology" },
  { value: "U.S. Army", label: "Retired Veteran" },
  { value: "Veteran-Owned", label: "Community-Driven Business" },
] as const;

export const foodSafetyServices = [
  {
    title: "HACCP Plan Development",
    summary:
      "Develop food safety plans that address the hazards and control measures relevant to your operation.",
    detail:
      "We help you examine your process, identify significant hazards and document practical controls, monitoring activities and corrective actions that fit your operation.",
  },
  {
    title: "SQF Certification Support",
    summary:
      "Get professional support as your business works toward SQF certification requirements.",
    detail:
      "From reviewing documentation to preparing your team for assessment, we support your preparation process. Certification decisions remain with the appropriate certification body.",
  },
  {
    title: "Regulatory Compliance Audits",
    summary:
      "Review food safety practices and identify areas that may require attention in relation to applicable regulatory requirements.",
    detail:
      "A structured review can help highlight documentation gaps, inconsistent practices and opportunities to strengthen your existing food safety system.",
  },
  {
    title: "Preventive Controls",
    summary:
      "Strengthen your food safety approach through appropriate preventive control systems and practices.",
    detail:
      "We help you consider process, food allergen, sanitation and other relevant controls within the context of your products, facility and regulatory obligations.",
  },
  {
    title: "ServSafe Instruction & Proctoring",
    summary:
      "Access ServSafe instruction and proctoring services to support food safety knowledge and training.",
    detail:
      "Instruction and examination proctoring help food service teams build essential knowledge and complete ServSafe assessment requirements through the appropriate channels.",
  },
] as const;

export const sanitationServices = [
  {
    title: "Commercial Facility Cleaning",
    summary: "Systematic cleaning for offices, warehouses, retail spaces and commercial buildings.",
    detail:
      "Cleaning activities are considered around the facility's use, traffic patterns, surfaces and operational schedule, with attention to consistent, repeatable work.",
  },
  {
    title: "Food Facility Sanitation",
    summary:
      "Sanitation programs for food manufacturing plants, commercial kitchens and food service operations.",
    detail:
      "We bring food safety thinking to sanitation activities, recognizing the relationship between hygienic environments, sound procedures and effective daily practice.",
  },
  {
    title: "Deep Cleaning & Disinfection",
    summary:
      "Deep cleaning, high-touch surface disinfection and pathogen-reduction practices appropriate to facility requirements.",
    detail:
      "Targeted cleaning and disinfection can complement routine work, using methods and products appropriate to the surfaces and needs of your environment.",
  },
  {
    title: "Sanitation Program Development",
    summary:
      "Written Sanitation Standard Operating Procedures (SSOPs) and master sanitation schedules tailored to your facility.",
    detail:
      "Clear procedures define what needs to be done, how, when and by whom—helping teams move from informal routines to a more consistent sanitation program.",
  },
  {
    title: "Sanitation Verification & Monitoring",
    summary:
      "ATP testing, environmental monitoring and sanitation effectiveness verification to help evaluate sanitation programs where appropriate.",
    detail:
      "Monitoring activities are selected according to the facility and program. Results can inform review, corrective action and ongoing improvement; they are interpreted in context rather than treated as a standalone guarantee.",
  },
  {
    title: "Staff Sanitation Training",
    summary:
      "Practical instruction in cleaning techniques, chemical handling and sanitation best practices.",
    detail:
      "Training helps staff understand not only the steps in a procedure, but also the reasons behind them and their role in maintaining a hygienic environment.",
  },
] as const;

export const audiences = [
  "Food manufacturing & processing",
  "Food-related businesses",
  "Commercial kitchens",
  "Food service operations",
  "Offices & commercial facilities",
  "Warehouses & retail spaces",
] as const;

export const values = [
  {
    title: "Expertise",
    description:
      "Applying scientific knowledge and decades of professional experience to each engagement.",
  },
  {
    title: "Integrity",
    description:
      "Communicating clearly and approaching every responsibility with honesty and care.",
  },
  {
    title: "Discipline",
    description:
      "Valuing thorough work, consistent procedures and attention to meaningful details.",
  },
  {
    title: "Community",
    description:
      "Recognizing that safer food and cleaner environments support the well-being of others.",
  },
] as const;

export const vsbeCredential = {
  badgeLabel: "VSBE Program",
  title: "Veteran-Owned Small Business Enterprise (VSBE)",
  description:
    "Recognised under the Veteran-Owned Small Business Enterprise (VSBE) programme, reflecting BH FS Consulting Services LLC’s veteran-owned leadership and commitment to accountable, high-standard service.",
} as const;
