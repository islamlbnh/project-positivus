import React from 'react'

const Section6 = () => {
    return (
        <div className=" my-20 max-w-6xl md:mx-auto mx-4">
            <div className="flex max-w-6xl mx-auto  gap-10  " >
                <h1 className="header  text-4xl font-medium"> Case Studies</h1>
                <p className="flex max-w-xl text-lg">Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies</p>
            </div>
            <div className="bg-[var(--dark)] divide-x-2 divide-white rounded-2xl text-white flex flex-wrap justify-between items-center mx-4 my-20 p-20 space-x-10 *:max-w-xs *:px-4  sm:flex-row sm:space-x-4 sm:flex-nowrap">
                <div className="sm:basis-1/3"> For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.</div>
                <div className="sm:basis-1/3">For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.</div>
                <div className="sm:basis-1/3"> For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.</div>


            </div>
        </div>
    )
}
export default Section6
