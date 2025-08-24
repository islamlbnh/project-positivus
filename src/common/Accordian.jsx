import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"

export default function MyAccordion() {
    return (
        <Accordion type="single" collapsible >
            <AccordionItem value="item-1" className="accordion mx-4 my-10">
                <AccordionTrigger className="flex items-center justify-between">
                    <span>Is it accessible?</span>
                </AccordionTrigger>
                <AccordionContent>
                    <hr style={{border: "1px solid var(--black)"}} className="my-10"/>
                    Yes. It adheres to the WAI-ARIA design pattern.
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    )
}
