import React, { useEffect } from 'react'
import Header from "@/screen/Header.jsx";
import Landing from "@/screen/Landing.jsx";
import Services from "@/screen/Services.jsx";
import OurWorking from "@/screen/OurWorking.jsx";
import CaseStudies from "@/screen/CaseStudies.jsx";
import Testimonials from "@/screen/Testimonials.jsx";
import Contact from "@/screen/Contact.jsx";
import Ad from "@/screen/Ad.jsx";
import Footer from "@/screen/Footer.jsx";


const App = () => {


    return (
        <div className="w-full bg-white">
            <Header/>
            <Landing/>
            <Services />
            <OurWorking />
            <Ad />
            {/*<CaseStudies/>*/}
            <Testimonials/>
            <Contact />
            <Footer/>
        </div>
    )
}
export default App