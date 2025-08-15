import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Dummy FAQ data
const faqData = [
  {
    question: "What are the benefits of taking supplements?",
    answer:
      "Supplements can help fill nutritional gaps, support specific health goals, and provide essential nutrients that may be lacking in your diet. They're designed to complement a healthy lifestyle, not replace whole foods.",
  },
  {
    question: "How do I know which supplements I need?",
    answer:
      "It's best to consult with a healthcare professional who can assess your individual needs based on your diet, lifestyle, health conditions, and any medications you're taking. Blood tests can also help identify specific deficiencies.",
  },
  {
    question: "Are your supplements third-party tested?",
    answer:
      "Yes, all our supplements undergo rigorous third-party testing for purity, potency, and quality. We work with certified laboratories to ensure our products meet the highest standards of safety and efficacy.",
  },
  {
    question: "What's the difference between natural and synthetic vitamins?",
    answer:
      "Natural vitamins are derived from food sources, while synthetic vitamins are manufactured in laboratories. Both can be effective, but natural vitamins often contain additional beneficial compounds and may be better absorbed by some individuals.",
  },
  {
    question: "How long does shipping take?",
    answer:
      "Standard shipping typically takes 3-5 business days within the continental US. We also offer expedited shipping options (1-2 business days) for faster delivery. International shipping times vary by location.",
  },
  {
    question: "What is your return policy?",
    answer:
      "We offer a 30-day money-back guarantee on all unopened products. If you're not satisfied with your purchase, you can return it for a full refund or exchange. Opened products may be eligible for partial refunds.",
  },
  {
    question: "Can I take multiple supplements together?",
    answer:
      "Many supplements can be taken together, but it's important to check for potential interactions. Some combinations may enhance absorption, while others might interfere with each other. Always read labels and consult with a healthcare provider.",
  },
  {
    question: "Do supplements expire?",
    answer:
      "Yes, supplements do have expiration dates. It's important to check the expiration date on the bottle and discard any expired products. Proper storage in a cool, dry place can help maintain potency until the expiration date.",
  },
];

export function FAQSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600">
            Find answers to common questions about our supplements and services
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqData.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-lg font-medium text-gray-900 hover:text-green-600">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Still have questions? We're here to help!
          </p>
          <button className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 transition-colors">
            Contact Support
          </button>
        </div>
      </div>
    </section>
  );
}
