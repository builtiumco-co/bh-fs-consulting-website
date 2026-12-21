export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const generalFaqs: readonly FaqItem[] = [
  {
    id: "services-provided",
    question: "What services does BH FS Consulting provide?",
    answer:
      "BH FS Consulting Services LLC provides professional food safety consulting and janitorial and sanitation services. Our services include HACCP plan development, SQF certification support, preventive controls, regulatory compliance assistance, commercial cleaning, sanitation programme development, and staff training.",
  },
  {
    id: "who-can-benefit",
    question: "Who can benefit from BH FS Consulting's services?",
    answer:
      "We support businesses that require professional assistance with food safety, quality assurance, sanitation, and facility hygiene. This may include food manufacturers, food processing facilities, commercial kitchens, food service operations, and other commercial establishments.",
  },
  {
    id: "how-to-get-started",
    question: "How do I get started with BH FS Consulting?",
    answer:
      "Getting started is simple. Contact us through our website, email, or telephone and tell us about your business and requirements. We will discuss your needs and the appropriate next steps.",
  },
  {
    id: "customised-solutions",
    question: "Does BH FS Consulting offer customised solutions?",
    answer:
      "Yes. We understand that every business and facility has different operational requirements. Our services can be discussed and tailored to address your organisation's specific food safety, sanitation, and quality assurance needs.",
  },
  {
    id: "request-consultation",
    question: "How can I request a consultation?",
    answer:
      "You can request a consultation by completing the contact form on our website, emailing bhfs@bridgh.net, or calling 667-855-9947. Please provide some information about your business and the services you require.",
  },
];

export const foodSafetyFaqs: readonly FaqItem[] = [
  {
    id: "what-is-haccp",
    question: "What is HACCP, and why is it important?",
    answer:
      "HACCP stands for Hazard Analysis and Critical Control Points. It is a systematic approach to identifying, evaluating, and controlling biological, chemical, and physical hazards that may affect food safety. A properly developed HACCP system helps businesses establish preventive controls and maintain safer food handling and production processes.",
  },
  {
    id: "develop-haccp-plan",
    question: "Can BH FS Consulting help develop a HACCP plan?",
    answer:
      "Yes. We provide HACCP plan development and support to help businesses identify relevant food safety hazards, determine appropriate control measures, establish monitoring procedures, and document their food safety processes.",
  },
  {
    id: "sqf-certification-support",
    question: "Do you provide SQF certification support?",
    answer:
      "Yes. BH FS Consulting assists businesses preparing for SQF certification through programme development, documentation support, gap assessments, and certification preparation guidance. Certification is awarded by an authorised certification body, not by BH FS Consulting.",
  },
  {
    id: "audits-and-compliance",
    question: "Do you assist with food safety audits and regulatory compliance?",
    answer:
      "Yes. We provide food safety audit assistance and regulatory compliance support to help businesses evaluate existing practices, identify potential gaps, and strengthen their food safety management systems.",
  },
  {
    id: "servsafe-instruction",
    question: "Do you provide ServSafe instruction and proctoring?",
    answer:
      "Yes. BH FS Consulting offers ServSafe instruction and proctoring. Contact us to discuss available services, training arrangements, and examination requirements.",
  },
];

export const sanitationFaqs: readonly FaqItem[] = [
  {
    id: "cleaning-and-sanitation-types",
    question: "What types of cleaning and sanitation services do you provide?",
    answer:
      "Our services include commercial facility cleaning, food facility sanitation, deep cleaning, disinfection, sanitation programme development, and related facility hygiene support. Service requirements can be discussed based on your facility and operational needs.",
  },
  {
    id: "develop-sanitation-procedures",
    question: "Do you develop sanitation procedures for food facilities?",
    answer:
      "Yes. We support the development of Sanitation Standard Operating Procedures (SSOPs), cleaning schedules, and documented sanitation practices designed around facility operations and applicable food safety requirements.",
  },
  {
    id: "sanitation-training",
    question: "Do you provide sanitation training for employees?",
    answer:
      "Yes. We provide sanitation-related staff training to help employees understand proper cleaning procedures, hygiene expectations, sanitation responsibilities, and the importance of consistent implementation.",
  },
  {
    id: "cleaning-vs-sanitising",
    question: "What is the difference between cleaning and sanitising?",
    answer:
      "Cleaning removes visible dirt, food residue, grease, and other unwanted material from surfaces. Sanitising reduces microorganisms on appropriately cleaned surfaces to levels considered acceptable under applicable standards. Both are important parts of an effective sanitation programme.",
  },
  {
    id: "tailored-sanitation-services",
    question: "Can sanitation services be tailored to our facility?",
    answer:
      "Yes. Sanitation requirements vary depending on the facility, its activities, equipment, surfaces, and operational procedures. We can discuss your facility's requirements and determine an appropriate service approach.",
  },
];
