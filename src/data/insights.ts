import type { AppPath } from "@/components/ButtonLink";
import { images, type StockImage } from "@/data/images";

export type ArticleSection = {
  id: string;
  title: string;
  paragraphs: string[];
  list?: string[];
  note?: string;
};

export type Article = {
  slug: string;
  path: AppPath;
  title: string;
  category: "Food Safety" | "Compliance" | "Sanitation";
  excerpt: string;
  image: StockImage;
  sections: ArticleSection[];
  readTime: number;
};

type ArticleInput = Omit<Article, "readTime">;

function withReadTime(article: ArticleInput): Article {
  const text = [
    article.title,
    article.excerpt,
    ...article.sections.flatMap((section) => [
      section.title,
      ...section.paragraphs,
      ...(section.list ?? []),
      section.note ?? "",
    ]),
  ].join(" ");
  const words = text.trim().split(/\s+/).length;
  return { ...article, readTime: Math.max(1, Math.ceil(words / 220)) };
}

export const haccpArticle = withReadTime({
  slug: "understanding-haccp",
  path: "/insights/understanding-haccp",
  title: "Understanding HACCP: What Every Food Business Should Know",
  category: "Food Safety",
  excerpt:
    "A practical introduction to the thinking behind HACCP, its seven principles and the value of understanding hazards and controls in your own operation.",
  image: images.foodInspection,
  sections: [
    {
      id: "what-is-haccp",
      title: "What is HACCP?",
      paragraphs: [
        "HACCP stands for Hazard Analysis and Critical Control Points. It is a systematic approach to identifying food safety hazards and establishing controls to prevent, eliminate or reduce them to acceptable levels. Rather than relying only on finished-product checks, HACCP focuses on understanding the process and managing risks where they can be controlled.",
        "A useful HACCP plan is specific to the products, process and facility it covers. A plan borrowed from another operation may overlook a hazard, include a control that does not apply or fail to reflect how work actually happens on the floor.",
      ],
    },
    {
      id: "seven-principles",
      title: "The seven HACCP principles",
      paragraphs: [
        "HACCP is commonly organized around seven principles. Together, they provide a logical structure for building and maintaining a plan.",
      ],
      list: [
        "Conduct a hazard analysis.",
        "Determine critical control points.",
        "Establish critical limits.",
        "Establish monitoring procedures.",
        "Establish corrective actions.",
        "Establish verification procedures.",
        "Establish record-keeping and documentation procedures.",
      ],
      note: "The application of these principles depends on the operation and its applicable requirements. Training and appropriate technical expertise are important when developing a plan.",
    },
    {
      id: "understand-hazards",
      title: "Start by understanding your hazards",
      paragraphs: [
        "Hazard analysis begins with a clear picture of ingredients, process steps, equipment, intended use and the people who may consume the food. Businesses commonly consider relevant biological, chemical and physical hazards. Allergen-related risks and other process-specific concerns may also need careful attention.",
        "The goal is not to list every conceivable issue. It is to identify hazards that are reasonably likely to occur and significant enough to require control, based on sound information and the realities of the operation.",
      ],
    },
    {
      id: "controls-and-limits",
      title: "Turn the analysis into workable controls",
      paragraphs: [
        "Where a critical control point is identified, the plan needs measurable or observable critical limits and a monitoring method that shows whether the process remains within those limits. Monitoring instructions should make clear what is checked, how, when and by whom.",
        "Corrective actions need to be decided before a deviation occurs. Staff should understand how to regain control, how to address potentially affected product and how to record what happened. Clear decisions reduce uncertainty during an already difficult situation.",
      ],
    },
    {
      id: "verification-records",
      title: "Verification, validation and records",
      paragraphs: [
        "Monitoring is not the whole system. Validation considers whether the selected controls and critical limits are capable of controlling the identified hazards. Verification asks whether the HACCP system is being followed and is working as intended. These activities are related, but they are not interchangeable.",
        "Records provide evidence of what was monitored, what was found and what action was taken. They should be legible, timely and useful to the people reviewing the system. A record that is completed but never reviewed misses an important opportunity to detect patterns or recurring problems.",
      ],
    },
    {
      id: "living-system",
      title: "Keep the plan connected to reality",
      paragraphs: [
        "A HACCP plan should be reviewed when relevant changes occur, such as a new ingredient, supplier, product, piece of equipment, process flow or intended use. Deviations, complaints and verification findings can also reveal a need to revisit earlier decisions.",
        "For a business getting started, a useful first step is to assemble accurate process information and involve people who understand daily operations. Professional support can help the team work through the analysis, document decisions and build a plan that employees can realistically follow.",
      ],
    },
  ],
});

export const sqfArticle = withReadTime({
  slug: "sqf-certification-preparation",
  path: "/insights/sqf-certification-preparation",
  title: "Preparing for SQF Certification: Where Should Businesses Start?",
  category: "Compliance",
  excerpt:
    "A clear starting framework for reviewing your current system, closing documentation gaps, preparing staff and approaching the SQF assessment process.",
  image: images.foodLab,
  sections: [
    {
      id: "scope-and-code",
      title: "Understand the applicable code and your scope",
      paragraphs: [
        "Preparation starts with knowing which SQF code and food sector category apply to the operation, along with the intended scope of certification. Requirements and expectations depend on that scope and the current SQF edition, so an old checklist or another company’s manual is not a reliable substitute for reviewing the applicable code.",
        "Define the products, processes and site activities involved. This helps the business understand which system elements apply and prevents teams from spending time building documentation that does not match the operation.",
      ],
    },
    {
      id: "review-system",
      title: "Review the system you already have",
      paragraphs: [
        "Most businesses are not starting from zero. Existing HACCP plans, sanitation procedures, supplier controls, training records, specifications and monitoring activities may provide part of the foundation. A gap assessment compares those current practices and documents with the applicable requirements.",
        "The review should include what happens in practice, not only what a procedure says. Interviews, record reviews and observation can reveal differences between the written system and daily work. Those differences often become the most useful preparation actions.",
      ],
    },
    {
      id: "document-procedures",
      title: "Build clear, usable documentation",
      paragraphs: [
        "Procedures should explain the activities the business actually performs, with responsibilities, records and review expectations that employees can understand. Documents need version control and a way to ensure current instructions are available where work takes place.",
        "More documentation is not always better. Repetitive forms and overly complex language can make a system harder to maintain. Aim for documents that support consistent action and records that provide meaningful evidence.",
      ],
      list: [
        "Confirm document ownership and approval.",
        "Remove or clearly control obsolete versions.",
        "Align forms and records with the written procedure.",
        "Make requirements accessible to the people performing the work.",
      ],
    },
    {
      id: "train-staff",
      title: "Train relevant staff for their roles",
      paragraphs: [
        "Employees need to understand the parts of the food safety system connected to their work. Training may cover monitoring, sanitation, allergen controls, hygiene, record completion, corrective actions and escalation of concerns. The depth and content should reflect each role.",
        "Training records show that an activity occurred; observation and conversation help assess whether the learning has transferred into practice. Preparation is an opportunity to clarify uncertainty before assessment day.",
      ],
    },
    {
      id: "assess-gaps",
      title: "Close gaps and verify effectiveness",
      paragraphs: [
        "Turn the gap assessment into assigned actions with realistic priorities. Significant food safety issues and missing fundamental controls need attention before cosmetic document improvements. Once actions are complete, verification helps determine whether they have been implemented and are working.",
        "Internal audits, record reviews, trend analysis and management review can help identify unresolved weaknesses. Allow enough time to generate evidence that revised practices are operating consistently.",
      ],
    },
    {
      id: "assessment-preparation",
      title: "Prepare for the assessment",
      paragraphs: [
        "Before the assessment, confirm the scope and arrangements with the chosen certification body, organize current documents and ensure relevant personnel understand their responsibilities. The objective is not to rehearse perfect answers; it is to demonstrate an accurate, functioning food safety system.",
        "Professional support can help a business interpret requirements, review readiness and prepare its team. Certification is assessed and awarded through the appropriate independent process, and no consultant can responsibly guarantee the outcome.",
      ],
      note: "Always consult the current SQF edition and the requirements of your selected certification body for decisions about your certification scope and assessment.",
    },
  ],
});

export const sanitationArticle = withReadTime({
  slug: "importance-of-sanitation-procedures",
  path: "/insights/importance-of-sanitation-procedures",
  title: "Why Written Sanitation Procedures Matter",
  category: "Sanitation",
  excerpt:
    "How SSOPs, clear responsibilities, master schedules, verification and routine review turn cleaning activities into a more consistent sanitation program.",
  image: images.sanitationDetail,
  sections: [
    {
      id: "consistency",
      title: "Consistency begins with clear instructions",
      paragraphs: [
        "Cleaning performed from memory or habit can vary between employees, shifts and supervisors. Written sanitation procedures create a shared reference for how a task should be completed. They help reduce ambiguity and make expectations easier to teach, review and maintain.",
        "Sanitation Standard Operating Procedures, often called SSOPs, connect individual cleaning tasks to a broader hygiene program. They are most useful when they reflect the actual facility, equipment, chemicals and workflow rather than generic language copied into a binder.",
      ],
    },
    {
      id: "ssop-contents",
      title: "What a useful SSOP should explain",
      paragraphs: [
        "The detail needed depends on the task and facility, but a practical procedure usually answers several basic questions. Employees should be able to identify the equipment or area, understand preparation and safety steps, perform the work in the correct sequence and know what to do if the result is not acceptable.",
      ],
      list: [
        "The area, equipment or surface covered by the procedure.",
        "Responsibilities and any required training or protective equipment.",
        "Cleaning tools, approved chemicals and applicable use instructions.",
        "Disassembly, cleaning, rinsing, sanitizing and reassembly steps where relevant.",
        "Monitoring, corrective action, verification and record-keeping expectations.",
      ],
      note: "Chemical products should be used according to their labels and applicable safety requirements. Procedures should never encourage unapproved mixing or use.",
    },
    {
      id: "master-schedule",
      title: "Connect procedures to the master sanitation schedule",
      paragraphs: [
        "A master sanitation schedule identifies what needs to be cleaned and how often, including items that may not be part of daily cleaning. It helps bring less frequent tasks into view, such as overhead surfaces, drains, hard-to-reach areas or periodic equipment breakdown.",
        "The schedule and SSOPs should work together. If the schedule assigns a task, employees need a current procedure and the time, tools and access necessary to complete it properly.",
      ],
    },
    {
      id: "responsibility-training",
      title: "Make responsibilities and training visible",
      paragraphs: [
        "A procedure should make clear who performs the work and who checks it. Responsibilities may differ between production, sanitation, maintenance and quality roles, so the boundaries should be understood before an issue arises.",
        "Training is most effective when it combines the written procedure with demonstration and supervised practice. Employees also need a clear way to report damaged equipment, chemical concerns, incomplete cleaning or conditions beyond their control.",
      ],
    },
    {
      id: "verification",
      title: "Monitoring and verification answer different questions",
      paragraphs: [
        "Monitoring checks whether scheduled activities and procedure steps are completed as intended. Verification considers whether the broader program is being followed and whether it is effective. Depending on the facility and program, verification may include inspection, record review, ATP testing, microbiological environmental monitoring or other appropriate methods.",
        "No single result proves that an entire environment is safe. Results should be interpreted in context, with attention to trends, sampling design, corrective actions and the limitations of the method.",
      ],
    },
    {
      id: "review",
      title: "Review procedures when conditions change",
      paragraphs: [
        "New equipment, chemicals, products, allergens, production schedules or recurring findings may require a procedure to change. Reviews should also consider employee feedback, deviations and verification trends.",
        "Written sanitation procedures matter because they make expectations visible and reviewable. When they are current, practical and supported by training and verification, they become working tools for consistency rather than documents stored away between audits.",
      ],
    },
  ],
});

export const articles: Article[] = [haccpArticle, sqfArticle, sanitationArticle];
