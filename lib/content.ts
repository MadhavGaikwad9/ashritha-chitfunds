export type FAQCategory =
  | "General information"
  | "Joining terminology"
  | "Contributions"
  | "Selection process"
  | "Discounts and deductions"
  | "Continuing obligations"
  | "Documents and agreements"
  | "Customer assistance";

export type FAQ = {
  id: string;
  category: FAQCategory;
  question: string;
  answer: string;
  relatedLink?: { href: string; label: string };
};

export const faqCategories: FAQCategory[] = [
  "General information",
  "Joining terminology",
  "Contributions",
  "Selection process",
  "Discounts and deductions",
  "Continuing obligations",
  "Documents and agreements",
  "Customer assistance"
];

export const faqs: FAQ[] = [
  {
    id: "chit-fund",
    category: "General information",
    question: "What is a chit fund?",
    answer: "A chit is a group arrangement in which subscribers contribute agreed instalments over a defined period. In each period, a subscriber is selected to receive the amount available under the arrangement, subject to its terms.",
    relatedLink: { href: "/how-it-works/", label: "Read how chit funds work" }
  },
  {
    id: "subscriber",
    category: "Joining terminology",
    question: "Who is a subscriber?",
    answer: "A subscriber is a person participating in a chit arrangement for an agreed ticket and period, as set out in the governing agreement.",
    relatedLink: { href: "/how-it-works/", label: "Read the customer guide" }
  },
  {
    id: "ticket",
    category: "Joining terminology",
    question: "What does a ticket mean?",
    answer: "A ticket represents one participation in the arrangement and its related contribution obligations. Refer to the agreement for the exact rights and obligations."
  },
  {
    id: "contribution",
    category: "Contributions",
    question: "How are monthly contributions determined?",
    answer: "The contribution amount and schedule are specified in the arrangement agreement. The examples on this website are fictional illustrations and do not describe an available scheme.",
    relatedLink: { href: "/examples/", label: "Explore fictional examples" }
  },
  {
    id: "joining",
    category: "Joining terminology",
    question: "Can I join a chit fund through this website?",
    answer: "No. This is an informational website and does not provide enrolment, registration or application functionality. Ask the company for verified information about any approved arrangement and its participation requirements.",
    relatedLink: { href: "/support/", label: "Read customer support information" }
  },
  {
    id: "payment-method",
    category: "Contributions",
    question: "How do I make contributions?",
    answer: "Payment schedules, accepted methods, receipts and late-payment terms depend on the specific approved agreement. Confirm these details through verified company channels before paying. This website does not accept or process payments.",
    relatedLink: { href: "/how-it-works/", label: "Review the customer guide" }
  },
  {
    id: "selection",
    category: "Selection process",
    question: "How is a subscriber selected?",
    answer: "The selection method, timing and any applicable procedure are governed by the specific agreement and applicable requirements. Confirm the process in the official documents before participating.",
    relatedLink: { href: "/how-it-works/", label: "Review the plain-language steps" }
  },
  {
    id: "auction",
    category: "Selection process",
    question: "Does every chit use an auction?",
    answer: "Do not assume the same selection procedure applies to every arrangement. Check the agreement for whether an auction is used, how selection is conducted and how any discount is treated.",
    relatedLink: { href: "/how-it-works/", label: "Review selection and auction questions" }
  },
  {
    id: "available-plans",
    category: "General information",
    question: "Are the examples on this website available chit plans?",
    answer: "No. The examples are fictional educational calculations based on the stated inputs. They are not current schemes, offers, available plans or payout promises.",
    relatedLink: { href: "/examples/", label: "Review the fictional examples" }
  },
  {
    id: "gross",
    category: "Discounts and deductions",
    question: "What is the gross amount?",
    answer: "For the educational examples here, gross amount means the number of tickets multiplied by the monthly contribution per ticket. It is not necessarily the amount a subscriber receives.",
    relatedLink: { href: "/examples/", label: "See the annotated calculations" }
  },
  {
    id: "discount",
    category: "Discounts and deductions",
    question: "What does discount mean in these examples?",
    answer: "The illustrative discount is a made-up value used to show a simple calculation. Actual treatment, deductions and distribution are determined by the applicable agreement and law.",
    relatedLink: { href: "/disclosures/", label: "Read the illustrative disclaimer" }
  },
  {
    id: "net",
    category: "Continuing obligations",
    question: "Does the net illustration mean future contributions stop?",
    answer: "No. A net illustration is only gross amount minus the illustrative discount. It does not describe continuing contributions or other obligations, which must be checked in the agreement.",
    relatedLink: { href: "/how-it-works/", label: "Learn about continuing obligations" }
  },
  {
    id: "agreement",
    category: "Documents and agreements",
    question: "Which documents should I read?",
    answer: "Read the complete agreement, schedules and applicable disclosures. Ask for clarification on fees, selection, payment timing, continuing obligations and complaint procedures before making a decision.",
    relatedLink: { href: "/disclosures/", label: "Review disclosure information" }
  },
  {
    id: "documents-required",
    category: "Documents and agreements",
    question: "Which documents will I need to provide?",
    answer: "Document requirements, if any, depend on the approved arrangement and company process. Request the current written list through verified company channels. This website does not collect or upload documents.",
    relatedLink: { href: "/support/", label: "Read customer support information" }
  },
  {
    id: "after-selection",
    category: "Continuing obligations",
    question: "Do contributions continue after a subscriber is selected?",
    answer: "Selection does not by itself establish that contributions or other responsibilities stop. Check the full agreement for the subscriber's continuing obligations and any applicable conditions.",
    relatedLink: { href: "/how-it-works/", label: "Review continuing obligations" }
  },
  {
    id: "complaint",
    category: "Customer assistance",
    question: "How do I raise a complaint?",
    answer: "The official complaint process and contact details have not been supplied for this website. Check approved company disclosures for verified channels before raising an arrangement-specific complaint.",
    relatedLink: { href: "/support/", label: "View customer support information" }
  },
  {
    id: "help",
    category: "Customer assistance",
    question: "Where can I ask for assistance?",
    answer: "Visit the Customer Support page for general guidance and information on existing-member assistance and complaints. Branch entries shown on this site are fictional samples.",
    relatedLink: { href: "/support/", label: "Visit customer support" }
  }
];

export const glossary = [
  { term: "Chit", definition: "A group arrangement with periodic contributions and a selection process governed by an agreement." },
  { term: "Subscriber", definition: "A person participating in the arrangement under its agreed terms." },
  { term: "Ticket", definition: "A unit of participation associated with contribution and agreement obligations." },
  { term: "Gross amount", definition: "An illustrative total before applying the example discount." },
  { term: "Discount", definition: "A reduction used in the example calculation; actual terms depend on the agreement." },
  { term: "Net illustration", definition: "Gross amount minus the illustrative discount; not a payout promise or actual payment obligation." }
];

export const branchSamples = [
  { name: "Central Area Sample", area: "Central area", note: "Fictional sample entry for directory layout." },
  { name: "Riverside Area Sample", area: "Riverside area", note: "Fictional sample entry for directory layout." }
];

export const checklistQuestions = [
  "What are all contribution amounts, due dates and payment methods?",
  "How does the selection process work under this agreement?",
  "What deductions may apply, and how are they calculated?",
  "What obligations continue after selection?",
  "What happens if a contribution is late or missed?",
  "Which documents should I review before signing?",
  "How can I raise a complaint and what is the response process?"
];
