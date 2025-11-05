import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  FAQ_ITEMS,
  FAQ_SECTION_TITLE,
  FAQ_SUBTITLE,
  FAQ_TITLE,
} from '@/constants';

export function Faq() {
  return (
    <section
      id="faq"
      className="container flex flex-col items-center gap-6 py-24 sm:gap-7"
    >
      <div className="flex flex-col gap-3">
        <span className="text-center font-bold text-primary uppercase">
          {FAQ_SECTION_TITLE}
        </span>
        <h2 className="text-balance text-center font-heading font-semibold text-3xl tracking-tight sm:text-4xl">
          {FAQ_TITLE}
        </h2>
      </div>
      <p className="max-w-lg text-balance text-center text-lg text-muted-foreground">
        {FAQ_SUBTITLE}
      </p>
      <Accordion
        type="single"
        collapsible
        className="mt-6 w-full max-w-3xl divide-y"
      >
        {FAQ_ITEMS.map((faq, index) => (
          <AccordionItem key={index} value={`item-${index}`}>
            <AccordionTrigger className="text-left">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
