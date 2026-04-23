export type FAQItemType = {
  id: string;
  question: string;
  answer: string;
};

export const faqData: FAQItemType[] = [
  {
    id: "timeline",
    question: "How long does a project take?",
    answer:
      "Most projects take between 3 to 6 weeks depending on scope, complexity and feedback speed.",
  },
  {
    id: "pricing",
    question: "What does it cost?",
    answer:
      "Pricing depends on the project type and requirements. We focus on ROI and business impact rather than just deliverables.",
  },
  {
    id: "startups",
    question: "Do you work with startups?",
    answer:
      "Yes. We work with both early-stage startups and established companies focused on growth.",
  },
  {
    id: "support",
    question: "Do you provide ongoing support?",
    answer:
      "Yes. We offer post-launch support, optimization and performance improvements.",
  },
  {
    id: "redesign",
    question: "Can you redesign an existing product?",
    answer:
      "Absolutely. We specialize in redesigning products to improve conversion, UX and scalability.",
  },
];
