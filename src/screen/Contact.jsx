
const Contact = () => {
    return (
        <div className="md:max-w-6xl mx-4 md:mx-auto py-8 rounded-2xl text-black my-20">
            <div className="flex md:mx-auto mx-4  gap-10  my-20" >
            <h1 className="header  text-4xl font-medium"> Contact Us</h1>
            <p className="flex max-w-sm text-lg">Connect with Us: Let's Discuss Your Digital Marketing Needs</p>
            </div>
            <div className={"flex w-full justify-between relative rounded-2xl overflow-hidden bg-[var(--grey)]"}>
            <div className={"flex  "}>
                <div className={" p-20 rounded-xl"}>
                <div className={""}>
                    {/*radio*/}
                <div className={"flex gap-8"}>
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="radio"
                            name="custom-radio"
                            value={"Say Hi"}
                            className="appearance-none
                        w-6 h-6
                        border
                        border-black
                        rounded-full
                        checked:bg-[radial-gradient(circle,var(--green)_40%,transparent_41%)]
                        cursor-pointer
                        transition"
                        />

                        <span>Say Hi</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="radio"
                            name="custom-radio"
                            value={"Get a Quote"}
                            className="appearance-none
                        w-6 h-6
                        border
                        border-black
                        rounded-full
                        checked:bg-[radial-gradient(circle,var(--green)_40%,transparent_41%)]
                        cursor-pointer
                        transition"
                        />

                        <span>Get a Quote</span>
                    </label>
                </div>
                    {/*end radio*/}
                    {/*start input*/}
                <div className={" lg:w-[400px]"}>
                    <label className={"flex flex-col gap-2 my-4  "} >
                    <h1>Name</h1>
                    <input type="text" className={"border-1 p-4 border-black rounded-lg"} placeholder={"Name"}/>
                    </label>
                    <label className={"flex flex-col gap-2 my-4  "} >
                        <h1 className="after:content-['*'] ">Email</h1>
                        <input type="email" className={"border-1 p-4 border-black rounded-lg"} placeholder={"Email"}/>
                    </label>
                    <label className={"flex flex-col gap-2 my-4  "} >
                        <h1 className="after:content-['*'] ">Message</h1>
                        <textarea className={"border-1 p-4 border-black rounded-lg"} placeholder={"Email"}/>
                    </label>
                    <button className={"button p-4 w-full bg-[var(--dark)] text-white  "}> Send Message</button>
                    {/*end input*/}
                </div>
                </div>
                </div>
            </div>
                <img src="/src/assets/svg/Contact.svg" className={" hidden w-[990px] sm:block md:ml-40"}/>
            </div>
        </div>
    )
}
export default Contact
