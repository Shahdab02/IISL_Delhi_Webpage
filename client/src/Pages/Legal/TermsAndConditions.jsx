import LegalDocument from "./LegalDocument";

const sections = [
  {
    title: "Using this website",
    paragraphs: [
      "This website provides information about IISL's training institute, courses, admissions and digital agency services. By using it, you agree to use the site lawfully and not interfere with its operation or security.",
      "Website content is general information, not an offer of admission, employment or a binding digital agency proposal. Specific details are confirmed directly with IISL.",
    ],
  },
  {
    title: "Courses and admissions",
    paragraphs: [
      "Course content, duration, schedules, mode, eligibility and fees may vary by programme and batch. Confirm the current details and applicable fees with IISL before enrolling or making a payment.",
      "Submitting an enquiry does not guarantee admission, course completion, certification, employment or placement. Any placement or career support is guidance and does not guarantee a job or outcome.",
    ],
  },
  {
    title: "Digital agency services",
    paragraphs: [
      "Agency pricing is based on the requirements and agreed scope of each project. Deliverables, fees, timelines, payment arrangements, revisions and any applicable usage rights should be confirmed in a written proposal or service agreement before work begins.",
      "You are responsible for providing accurate project information and ensuring that materials you supply may lawfully be used for the requested work.",
    ],
  },
  {
    title: "Fees, cancellations and project-specific terms",
    paragraphs: [
      "Payment, cancellation, refund and rescheduling conditions depend on the specific course enrolment or agency agreement provided to you. Please ask IISL for those terms and clarification before making a payment or approving a project.",
    ],
  },
  {
    title: "Content and intellectual property",
    paragraphs: [
      "Unless stated otherwise, the website's text, branding, design and other materials belong to IISL or their respective rights holders. You may view and use the website for personal, non-commercial reference, but may not copy, republish or commercially use its content without permission.",
      "When you submit information or materials through the website, you confirm that you are allowed to share them and permit IISL to use them only to respond to your request or provide the service you asked for.",
    ],
  },
  {
    title: "Third-party services and availability",
    paragraphs: [
      "The website may link to third-party platforms, including form providers and messaging services. Their terms apply when you use them, and IISL is not responsible for their content or operation.",
      "We work to keep the website information current and the site available, but do not guarantee uninterrupted access or that every page will always be error-free.",
    ],
  },
  {
    title: "Limitation and updates",
    paragraphs: [
      "To the extent permitted by applicable law, IISL is not responsible for losses arising from reliance on general website information, temporary unavailability, or third-party websites. These terms do not limit any rights that cannot legally be excluded.",
      "We may update these terms as our website or services change. The current version and update date will be shown on this page. Course-specific or project-specific written agreements govern where they contain more specific terms.",
    ],
  },
  {
    title: "Contact",
    paragraphs: [
      "For questions about these terms, contact IISL at iisldelhi@gmail.com or visit 647 Gram Sabha Main Road, Rohini Sector 23, Delhi 110086, India.",
    ],
  },
];

const TermsAndConditions = () => (
  <LegalDocument
    title="Terms & Conditions"
    intro="These terms apply to your use of the IISL website and provide general information about our training and digital agency services."
    sections={sections}
  />
);

export default TermsAndConditions;
