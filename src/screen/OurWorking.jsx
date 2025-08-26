// should add data and map through all os the to git accordion for each ***caution****
import {Accordion, AccordionContent, AccordionItem, AccordionTrigger} from "@/components/ui/accordion.jsx";

const OurWorking = () => {
    return (
        <div className="max-w-6xl mx-auto my-20">
            <div className="flex max-w-6xl md:mx-auto  mx-4 gap-10 " >
                <h1 className="header  text-4xl font-medium"> Our Working Process </h1>
                <p className="flex max-w-xl text-lg">Step-by-Step Guide to Achieving Your Business Goals</p>
            </div>


            <Accordion type="single" collapsible >
                <AccordionItem value="item-1" className="accordion mx-4 my-10">
                    <AccordionTrigger className="flex  gap-2">
                        <div>
                            <span className={"text-5xl font-medium mr-4"}>00</span>
                            <span className={"text-2xl font-medium "} >Consultation</span>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent>
                        <hr style={{border: "1px solid var(--black)"}} className="my-10"/>
                        During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.                </AccordionContent>
                </AccordionItem>
            </Accordion>
            <Accordion type="single" collapsible >
                <AccordionItem value="item-1" className="accordion mx-4 my-10">
                    <AccordionTrigger className="flex  gap-2">
                        <div>
                            <span className={"text-5xl font-medium mr-4"}>00</span>
                            <span className={"text-2xl font-medium "} >Consultation</span>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent>
                        <hr style={{border: "1px solid var(--black)"}} className="my-10"/>
                        During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.                </AccordionContent>
                </AccordionItem>
            </Accordion>

        </div>
    )
}
export default OurWorking
