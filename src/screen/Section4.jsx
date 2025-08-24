import React from 'react'
import Accordian from "@/common/Accordian.jsx";

const Section4 = () => {
    return (
        <div className="max-w-6xl mx-auto my-20">
            <div className="flex max-w-6xl md:mx-auto  mx-4 gap-10 " >
                <h1 className="header  text-4xl font-medium"> Our Working Process </h1>
                <p className="flex max-w-xl text-lg">Step-by-Step Guide to Achieving Your Business Goals</p>
            </div>
            <Accordian/>
            <Accordian/>

        </div>
    )
}
export default Section4
