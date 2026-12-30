import LegalDocument from "./LegalDocument";

const sections = [
  {
    title: "Information we collect",
    paragraphs: [
      "We collect information you choose to provide when you contact us, enquire about a course or digital service, apply for admission, or submit a career application.",
    ],
    items: [
      "Contact and enquiry details such as your name, phone number, email address, enquiry type, course or service interest, business name and message.",
      "Admission enquiry details such as your qualification, selected course, preferred mode and other information you include in the form.",
      "Career application details such as your name, contact information, the role you are applying for, your message and any résumé link you submit.",
      "Basic technical and diagnostic information may be processed by our website hosting or form providers to operate and protect their services.",
    ],
  },
  {
    title: "How we use your information",
    paragraphs: [
      "We use submitted information to respond to enquiries, provide course and admission information, review career applications, discuss digital agency requirements, and deliver services you request. We may also use it to protect the website and meet applicable legal obligations.",
    ],
  },
  {
    title: "Form and communication providers",
    paragraphs: [
      "Website forms are processed through Formspree. Information you submit is sent to that provider and made available to IISL so we can respond. Formspree handles information under its own privacy terms.",
      "If you choose to contact us through WhatsApp, email, social media or another linked service, that provider will process your information under its own terms and privacy policy.",
    ],
  },
  {
    title: "Cookies and analytics",
    paragraphs: [
      "The current website does not intentionally use analytics or advertising-tracking cookies. Hosting and third-party services may process technical data or use their own cookies when you visit or follow their links. Their practices are governed by their own policies.",
    ],
  },
  {
    title: "Sharing and retention",
    paragraphs: [
      "We do not sell your enquiry or application information. We share it only with service providers that help us operate forms, communications or the website, or when disclosure is required by law.",
      "We keep personal information only as long as reasonably needed to respond to you, manage an admission or application, provide a requested service, and meet legal or record-keeping requirements.",
    ],
  },
  {
    title: "Your choices and requests",
    paragraphs: [
      "You may ask us to access, correct or delete information you have provided by emailing iisldelhi@gmail.com. We may need to retain some information where required by law or for legitimate record-keeping.",
      "Please do not include sensitive personal information in a general enquiry form unless it is necessary for your request.",
    ],
  },
  {
    title: "Third-party websites",
    paragraphs: [
      "Our website may link to external websites and services. IISL does not control their content or privacy practices; review the relevant provider's policy before sharing information with them.",
    ],
  },
  {
    title: "Changes and contact",
    paragraphs: [
      "We may update this policy when our services or data practices change. The latest version and its update date will be published on this page.",
      "For privacy questions or requests, email iisldelhi@gmail.com or write to IISL, 647 Gram Sabha Main Road, Rohini Sector 23, Delhi 110086, India.",
    ],
  },
];

const PrivacyPolicy = () => (
  <LegalDocument
    title="Privacy Policy"
    intro="This policy explains how Indian Institute of Skills & Languages (IISL) handles information when you browse our website or contact us about training, admissions, careers or digital agency services."
    sections={sections}
  />
);

export default PrivacyPolicy;
