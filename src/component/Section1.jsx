import React from 'react'

const Section1 = () => {
    return (
        <>
        <section className="max-w-6xl mx-auto py-10 flex flex-col md:flex-row items-center justify-between">
            <div className="max-w-xl  mx-4 ">
                <h1 className="font-medium text-6xl leading-16">
                    Navigating the digital landscape for success
                </h1>
                <p className="py-6 text-xl leading-8 ">
                    Our digital marketing agency helps businesses <br/> grow and succeed online through a range of <br/> services including SEO, PPC, social media marketing,<br/> and content creation.
                </p>
                <button className="button bg-[var(--dark)] text-white mt-2">
                    Book a consultation
                </button>

            </div>
            <div className="mx-4">

                <img src="/public/Illustration.jpg"/>
            </div>

        </section>
        <div className="max-w-6xl mx-auto flex items-center justify-between">
            <img src="/public/Logotypes.svg"/>
        </div>
        </>

    )
}
export default Section1
