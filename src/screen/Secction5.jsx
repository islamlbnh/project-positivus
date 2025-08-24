import React from 'react'

const Secction5 = () => {
    return (
        <div className="container max-w-6xl mx-auto my-20">
            <div className="mx-4 bg-[var(--grey)] rounded-2xl flex  md:flex-row flex-col md:items-center items-start   gap-x-6">
                <div className="space-y-6 max-w-xl md:max-w-md  mx-auto ">
                    <h1 className="text-3xl font-medium">Let’s make things happen</h1>
                    <p className="text-gray-600 ">Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.</p>
                    <button className="button bg-[var(--dark)})] text-white flex-none">Get your free proposal</button>
                </div>
                <div className="max-w-xl md:max-w-md mt-6 md:mt-0 mx-auto">
                    <img src="/public/Frame.svg" className="mx-auto bg-[var(--grey)] "  alt="photo"/>

                </div>
            </div>
        </div>
    )
}
export default Secction5
