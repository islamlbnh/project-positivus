import React from 'react'
import Card from "@/common/Card.jsx";
import services from "../assets/Serivces.js";

const Section3 = () => {
    return (
        <section className="max-w-6xl mx-auto my-20">
            <div className="  grid grid-cols-1 lg:grid-cols-2 gap-10">
                {services.map((obj, i) => (
                    <Card
                        key={i}
                        header1={obj.header1}
                        header2={obj.header2}
                        img={obj.img}
                    />
                ))}
            </div>
        </section>
    )
}

export default Section3;
