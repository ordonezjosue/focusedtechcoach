import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

interface FAQItem {
  question: string
  answer: string
}

interface FAQProps {
  items: FAQItem[]
}

export default function FAQ({ items }: FAQProps) {
  return (
    <section id="faq" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground">
            Get answers to common questions about our tech coaching services
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {items.map((item, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="bg-background border rounded-lg px-6"
            >
              <AccordionTrigger 
                className="text-left font-semibold hover:no-underline py-6"
                data-testid={`trigger-faq-${index}`}
              >
                {item.question}
              </AccordionTrigger>
              <AccordionContent 
                className="pb-6 text-muted-foreground leading-relaxed"
                data-testid={`content-faq-${index}`}
              >
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Don't see your question answered?
          </p>
          <p className="text-sm">
            Contact us at{" "}
            <a 
              href="mailto:hello@focusedtech.coach" 
              className="text-primary hover:underline font-medium"
              data-testid="link-contact-email"
            >
              hello@focusedtech.coach
            </a>{" "}
            or call{" "}
            <a 
              href="tel:+1-603-555-0123" 
              className="text-primary hover:underline font-medium"
              data-testid="link-contact-phone"
            >
              (603) 555-0123
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}