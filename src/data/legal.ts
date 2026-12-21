export type LegalSection = {
  id: string;
  heading: string;
  paragraphs?: readonly string[];
  list?: readonly string[];
  afterList?: readonly string[];
  includeContactBlock?: boolean;
};

export type LegalDocument = {
  eyebrow: string;
  title: string;
  entity: string;
  effectiveDate: string;
  website: string;
  sections: readonly LegalSection[];
};

export const privacyPolicy: LegalDocument = {
  eyebrow: "LEGAL & PRIVACY",
  title: "Privacy Policy",
  entity: "BH FS Consulting Services LLC",
  effectiveDate: "December 21, 2026",
  website: "https://bridgh.net/",
  sections: [
    {
      id: "introduction",
      heading: "1. Introduction",
      paragraphs: [
        'BH FS Consulting Services LLC ("BH FS Consulting," "we," "our," or "us") respects the privacy of visitors to our website and is committed to handling personal information responsibly.',
        "This Privacy Policy explains how we collect, use, disclose, and protect information when you visit https://bridgh.net/, contact us, submit an enquiry, or otherwise interact with our website.",
        "By using our website, you acknowledge that you have read this Privacy Policy.",
      ],
    },
    {
      id: "information-we-collect",
      heading: "2. Information We Collect",
      paragraphs: [
        "We may collect information that you voluntarily provide when interacting with our website, including when submitting a contact or consultation request.",
        "This information may include:",
      ],
      list: [
        "Full name.",
        "Business or organisation name.",
        "Email address.",
        "Telephone number.",
        "The type of service you are interested in.",
        "Details or messages you include in your enquiry.",
      ],
      afterList: [
        "Depending on how you access our website, certain technical information may also be collected automatically. This may include: Internet Protocol (IP) address; browser type and version; device and operating system information; pages visited and interactions with the website; and date, time, and general usage information.",
        "This technical information may be collected through website hosting, security, and analytics services where those services are enabled.",
      ],
    },
    {
      id: "how-we-use-information",
      heading: "3. How We Use Your Information",
      paragraphs: ["Information collected through our website may be used to:"],
      list: [
        "Respond to enquiries and consultation requests.",
        "Communicate with prospective and existing clients.",
        "Understand the food safety, quality assurance, or sanitation services a business may require.",
        "Provide information about our consulting and sanitation services.",
        "Improve website performance, content, and user experience.",
        "Maintain website security and prevent misuse.",
        "Meet applicable legal and regulatory obligations.",
      ],
      afterList: [
        "We will not use personal information for purposes materially different from those described in this policy without providing appropriate notice where required.",
      ],
    },
    {
      id: "food-safety-enquiries",
      heading: "4. Food Safety and Business Enquiries",
      paragraphs: [
        "When you contact BH FS Consulting about services such as HACCP plan development, SQF certification support, preventive controls, regulatory compliance assistance, ServSafe instruction, or janitorial and sanitation services, you may voluntarily provide business-related information.",
        "Please avoid submitting confidential business records, sensitive employee information, proprietary production information, or other highly sensitive materials through the general website contact form.",
        "If such information is required to provide consulting services, appropriate arrangements for secure communication and handling should be agreed upon separately.",
      ],
    },
    {
      id: "how-we-share-information",
      heading: "5. How We Share Information",
      paragraphs: [
        "BH FS Consulting does not sell personal information collected through its website.",
        "We may share information when reasonably necessary with:",
      ],
      list: [
        "Website hosting and infrastructure providers.",
        "Website form-processing and communication providers.",
        "Analytics and website performance providers, where enabled.",
        "Professional advisers or service providers assisting our business.",
        "Government authorities or other parties where disclosure is required by law or necessary to protect legal rights and security.",
      ],
      afterList: [
        "Third-party service providers may process information on our behalf under their applicable terms and privacy practices.",
      ],
    },
    {
      id: "cookies-and-analytics",
      heading: "6. Cookies and Website Analytics",
      paragraphs: [
        "Our website or its service providers may use cookies and similar technologies to support website functionality, security, performance measurement, and analytics.",
        "Cookies are small files stored on your device that may help a website remember certain information about your visit.",
        "Where analytics services are enabled, they may collect information about how visitors use the website, such as pages viewed, device information, and general interaction patterns.",
        "You can manage cookies through your browser settings. Disabling certain cookies may affect some website functionality.",
        "Where required by applicable law, we will provide appropriate information and obtain consent before using non-essential cookies or tracking technologies.",
      ],
    },
    {
      id: "data-security",
      heading: "7. Data Security",
      paragraphs: [
        "We take reasonable administrative and technical measures to protect personal information against unauthorised access, disclosure, alteration, or destruction.",
        "However, no website, electronic communication system, or method of internet transmission can be guaranteed to be completely secure.",
        "Visitors should avoid transmitting sensitive or confidential information through unsecured website forms or ordinary email.",
      ],
    },
    {
      id: "data-retention",
      heading: "8. Data Retention",
      paragraphs: [
        "We retain personal information only for as long as reasonably necessary to fulfil the purposes for which it was collected, respond to enquiries, maintain appropriate business records, resolve disputes, and meet applicable legal obligations.",
        "The specific retention period may depend on the nature of the information and the circumstances in which it was collected.",
      ],
    },
    {
      id: "your-privacy-rights",
      heading: "9. Your Privacy Rights",
      paragraphs: [
        "Depending on your location and applicable privacy laws, you may have rights concerning your personal information, including the right to:",
      ],
      list: [
        "Request access to personal information we hold about you.",
        "Request correction of inaccurate information.",
        "Request deletion of certain personal information.",
        "Object to or restrict certain processing activities.",
        "Withdraw consent where processing is based on consent.",
        "Request a copy of certain information where applicable.",
      ],
      afterList: [
        "To make a privacy-related request, contact us using the details provided below.",
        "We may need to verify your identity before responding to certain requests. Some requests may be subject to legal exceptions.",
      ],
    },
    {
      id: "third-party-websites",
      heading: "10. Third-Party Websites",
      paragraphs: [
        "Our website may contain links to external websites, platforms, or resources.",
        "BH FS Consulting is not responsible for the privacy practices, security, or content of third-party websites. We encourage visitors to review the privacy policies of external websites before providing personal information.",
      ],
    },
    {
      id: "childrens-privacy",
      heading: "11. Children's Privacy",
      paragraphs: [
        "Our website and professional consulting services are intended for businesses and general audiences, not specifically for children.",
        "We do not knowingly collect personal information directly from children under the age of 13 through our website. If we become aware that such information has been collected without appropriate authorisation, we will take reasonable steps to address it.",
      ],
    },
    {
      id: "changes-to-policy",
      heading: "12. Changes to This Privacy Policy",
      paragraphs: [
        "We may update this Privacy Policy periodically to reflect changes in our website, business operations, technology, or applicable legal requirements.",
        "Any updates will be published on this page with a revised effective date.",
        "We encourage visitors to review this page periodically.",
      ],
    },
    {
      id: "contact-us",
      heading: "13. Contact Us",
      paragraphs: [
        "If you have questions about this Privacy Policy or wish to make a privacy-related request, please contact:",
      ],
      includeContactBlock: true,
    },
  ],
};

export const termsOfUse: LegalDocument = {
  eyebrow: "LEGAL & TERMS",
  title: "Terms of Use",
  entity: "BH FS Consulting Services LLC",
  effectiveDate: "December 21, 2026",
  website: "https://bridgh.net/",
  sections: [
    {
      id: "acceptance-of-terms",
      heading: "1. Acceptance of These Terms",
      paragraphs: [
        'Welcome to the website of BH FS Consulting Services LLC ("BH FS Consulting," "we," "our," or "us").',
        "These Terms of Use govern your access to and use of https://bridgh.net/ and its website content, resources, and features.",
        "By accessing or using this website, you agree to these Terms of Use. If you do not agree, please discontinue use of the website.",
      ],
    },
    {
      id: "about-bh-fs-consulting",
      heading: "2. About BH FS Consulting",
      paragraphs: [
        "BH FS Consulting Services LLC is a veteran-owned consulting business providing professional food safety consulting and janitorial and sanitation services.",
        "Our areas of service include:",
      ],
      list: [
        "Food safety consulting and quality assurance support.",
        "HACCP plan development and support.",
        "SQF certification preparation and support.",
        "Preventive controls and food safety programme assistance.",
        "Regulatory compliance support and audits.",
        "ServSafe instruction and proctoring.",
        "Commercial cleaning and sanitation services.",
        "Food facility sanitation and sanitation programme development.",
        "Sanitation procedures, schedules, monitoring, and staff training.",
      ],
      afterList: [
        "The availability, scope, and terms of individual services are subject to separate discussions and written agreements.",
      ],
    },
    {
      id: "website-information",
      heading: "3. Website Information and Educational Content",
      paragraphs: [
        "The information provided on this website is intended for general informational and educational purposes.",
        "Our website may contain articles, resources, explanations, and insights relating to food safety, HACCP, SQF certification, sanitation practices, quality assurance, and related professional subjects.",
        "Although we make reasonable efforts to provide useful and accurate information, we do not guarantee that all website content is complete, current, or applicable to every business or situation.",
        "Food safety requirements and regulatory expectations may vary depending on the industry, location, operation, applicable regulations, and circumstances of an individual business.",
        "Website content should not be treated as a substitute for a professional assessment, legal advice, regulatory interpretation, or consulting engagement tailored to your organisation.",
      ],
    },
    {
      id: "no-automatic-relationship",
      heading: "4. No Automatic Consulting Relationship",
      paragraphs: [
        "Accessing this website, reading its content, or submitting an enquiry does not automatically establish a consultant-client relationship between you and BH FS Consulting.",
        "A professional consulting relationship is established only when the parties agree to the relevant scope of work and applicable engagement terms.",
        "Before services begin, the parties may need to agree on matters such as:",
      ],
      list: [
        "Services to be provided.",
        "Project scope and deliverables.",
        "Fees and payment arrangements.",
        "Timelines and responsibilities.",
        "Confidentiality and information handling.",
        "Other applicable engagement conditions.",
      ],
    },
    {
      id: "no-guarantee",
      heading: "5. No Guarantee of Certification or Regulatory Outcomes",
      paragraphs: [
        "BH FS Consulting may provide support relating to HACCP programmes, SQF certification preparation, preventive controls, regulatory compliance, and sanitation systems.",
        "However, we do not guarantee that a business will obtain a particular certification, pass an inspection, receive regulatory approval, avoid enforcement action, or achieve a specific business outcome.",
        "Certification decisions and regulatory determinations are made by the relevant certification bodies, regulatory authorities, or other authorised organisations.",
        "Businesses remain responsible for their own operations, food safety programmes, regulatory obligations, and implementation of appropriate controls.",
      ],
    },
    {
      id: "acceptable-use",
      heading: "6. Acceptable Website Use",
      paragraphs: ["You agree to use this website lawfully and responsibly.", "You must not:"],
      list: [
        "Use the website for unlawful, fraudulent, or misleading purposes.",
        "Attempt to gain unauthorised access to the website or its systems.",
        "Interfere with the website's functionality, security, or availability.",
        "Introduce malicious software, harmful code, or disruptive material.",
        "Copy, reproduce, or distribute website content for commercial purposes without appropriate permission.",
        "Submit false, misleading, or abusive enquiries through website forms.",
        "Use automated methods to extract or collect website information in a manner that violates applicable laws or these Terms.",
      ],
      afterList: [
        "We reserve the right to restrict access where we reasonably believe website use violates these Terms or threatens the security or operation of the website.",
      ],
    },
    {
      id: "intellectual-property",
      heading: "7. Intellectual Property",
      paragraphs: [
        "Unless otherwise stated, the content on this website, including written materials, branding, graphics, visual designs, website layouts, and other original materials, belongs to BH FS Consulting Services LLC or its respective licensors.",
        "You may access and use website content for personal and general informational purposes.",
        "You may not reproduce, modify, republish, distribute, commercially exploit, or create derivative works from protected website content without prior written permission from the appropriate rights holder.",
        "Nothing in these Terms transfers ownership of BH FS Consulting's intellectual property to website visitors.",
      ],
    },
    {
      id: "third-party-links",
      heading: "8. Third-Party Links and Services",
      paragraphs: [
        "This website may contain links to third-party websites, platforms, or services for additional information or convenience.",
        "These external services operate independently and may have their own terms, privacy policies, and operating conditions.",
        "BH FS Consulting does not control and is not responsible for the content, availability, security, or practices of third-party websites.",
        "Accessing third-party websites is at your own discretion.",
      ],
    },
    {
      id: "website-availability",
      heading: "9. Website Availability",
      paragraphs: [
        "We aim to keep our website accessible and functioning properly. However, we do not guarantee uninterrupted availability, error-free operation, or continuous access.",
        "The website may occasionally be unavailable due to maintenance, technical issues, hosting interruptions, updates, or circumstances beyond our control.",
        "We reserve the right to modify, suspend, or discontinue any part of the website without prior notice where reasonably necessary.",
      ],
    },
    {
      id: "limitation-of-liability",
      heading: "10. Limitation of Liability",
      paragraphs: [
        "To the extent permitted by applicable law, BH FS Consulting Services LLC shall not be liable for losses or damages arising solely from:",
      ],
      list: [
        "Reliance on general information published on this website without obtaining appropriate professional advice.",
        "Temporary website interruptions or technical errors.",
        "Third-party websites or services accessed through external links.",
        "Unauthorised access or events beyond our reasonable control.",
      ],
      afterList: [
        "Nothing in these Terms excludes or limits liability where such exclusion or limitation is prohibited by applicable law.",
        "Any liability arising from professional consulting services will be governed by the applicable written service agreement and relevant law.",
      ],
    },
    {
      id: "indemnification",
      heading: "11. Indemnification",
      paragraphs: [
        "To the extent permitted by applicable law, you agree not to misuse the website in a manner that causes harm to BH FS Consulting or violates the rights of others.",
        "Where your unlawful or prohibited use of the website causes a third-party claim, loss, or damage, applicable legal responsibility may arise.",
      ],
    },
    {
      id: "privacy",
      heading: "12. Privacy",
      paragraphs: [
        "Your use of this website is also subject to our Privacy Policy, which explains how information submitted through the website and certain technical information may be collected and handled.",
        "Please review our Privacy Policy for further information.",
      ],
    },
    {
      id: "changes-to-terms",
      heading: "13. Changes to These Terms",
      paragraphs: [
        "BH FS Consulting may revise these Terms of Use from time to time to reflect changes in website functionality, business operations, or applicable legal requirements.",
        "Updated Terms will be published on this page with a revised effective date.",
        "Your continued use of the website after updated Terms are published constitutes acceptance of the revised Terms to the extent permitted by applicable law.",
      ],
    },
    {
      id: "governing-law",
      heading: "14. Governing Law",
      paragraphs: [
        "These Terms of Use are subject to applicable laws and regulations.",
        "The governing law and resolution of disputes relating to a specific consulting engagement may be further addressed in the written agreement between BH FS Consulting and the relevant client.",
        "Nothing in these Terms is intended to remove any rights or protections that cannot lawfully be excluded under applicable law.",
      ],
    },
    {
      id: "contact-information",
      heading: "15. Contact Information",
      paragraphs: ["For questions concerning these Terms of Use, please contact:"],
      includeContactBlock: true,
    },
  ],
};
