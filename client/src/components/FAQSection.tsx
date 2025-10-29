import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is NVOCC and how does it benefit my business?",
    answer: "NVOCC (Non-Vessel Operating Common Carrier) means we consolidate cargo from multiple shippers and issue our own bills of lading. This provides you with flexible shipping solutions, better rates, and simplified documentation without needing to book full container loads.",
  },
  {
    question: "How do you handle ODC (Out of Gauge) cargo?",
    answer: "We specialize in ODC shipments with 26+ years of experience. Our team handles specialized equipment, custom securing methods, route surveys, and regulatory approvals to ensure safe transport of oversized or overweight cargo.",
  },
  {
    question: "What shipping routes do you cover?",
    answer: "We provide global coverage with established routes across Asia, Europe, Americas, Middle East, and Africa. Our network includes major ports worldwide with reliable feeder services to remote locations.",
  },
  {
    question: "How can I track my shipment?",
    answer: "Once your cargo is booked, you'll receive tracking credentials to monitor your shipment in real-time through our online portal. You can track vessel movements, port arrivals, and estimated delivery times 24/7.",
  },
  {
    question: "What documents are required for international shipping?",
    answer: "Typically you'll need: Commercial Invoice, Packing List, Bill of Lading, Certificate of Origin, and specific permits depending on cargo type. Our team assists with all documentation and customs clearance procedures.",
  },
  {
    question: "Do you provide insurance for cargo?",
    answer: "Yes, we offer comprehensive marine cargo insurance options. Our team can help you choose appropriate coverage based on your cargo value and shipping route to protect against loss or damage.",
  },
  {
    question: "What is your average transit time?",
    answer: "Transit times vary by route and service type. Major lanes typically range from 15-45 days for ocean freight. Contact us with your specific route for accurate timing and schedule options.",
  },
  {
    question: "Can you handle customs clearance?",
    answer: "Absolutely. Our end-to-end supply chain solutions include full customs clearance services, regulatory compliance, duty calculation, and documentation support for both imports and exports.",
  },
];

export default function FAQSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-faq-heading">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Find answers to common questions about our shipping and logistics services
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="bg-background rounded-lg px-6 border" data-testid={`faq-item-${index}`}>
              <AccordionTrigger className="text-left hover:no-underline" data-testid={`faq-question-${index}`}>
                <span className="font-semibold">{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed" data-testid={`faq-answer-${index}`}>
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
