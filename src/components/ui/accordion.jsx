import * as React from "react"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { cn } from "@/lib/utils"
import {useState} from "react";

function Accordion({ className, ...props }) {
    return (
        <AccordionPrimitive.Root
            data-slot="accordion"
            className={cn( className)} // ✅ apply your .accordion styles
            {...props}
        />
    )
}

function AccordionItem({ className, ...props }) {
    return (
        <AccordionPrimitive.Item
            data-slot="accordion-item"
            className={cn(
                "border-b last:border-b-0 transition-colors",

                // ✅ whole item green when open
                "data-[state=open]:bg-[var(--green)]",

                className
            )}
            {...props}
        />
    )
}

function AccordionTrigger({ className, children, ...props }) {
    const[clicked ,setclicked]=useState(true)
    return (
        <AccordionPrimitive.Header className="flex w-full">
            <AccordionPrimitive.Trigger
                data-slot="accordion-trigger"
                onClick={() => setclicked(!clicked)}
                className={cn(
                    "flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-all outline-none disabled:pointer-events-none disabled:opacity-50",
                    "[&[data-state=open]>div>img]:rotate-180",
                    className
                )}
                {...props}
            >
                {children}
                <div className="transition-transform">
                    {clicked ?
                        <img
                            src="/src/assets/svg/PropertyPlus.svg"
                            alt="plus"
                            className="data-[state=open]:hidden"
                        />

                        :
                    <img
                        src="/src/assets/svg/PropertyMinus.svg"
                        alt="minus"
                        className=" data-[state=open]:block"
                    />
                    }
                </div>
            </AccordionPrimitive.Trigger>
        </AccordionPrimitive.Header>
    )
}

function AccordionContent({ className, children, ...props }) {
    return (
        <AccordionPrimitive.Content
            data-slot="accordion-content"
            className="data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm"
            {...props}
        >
            <div className={cn("pt-0 pb-4", className)}>{children}</div>
        </AccordionPrimitive.Content>
    )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
