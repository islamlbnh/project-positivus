import React from 'react'
import Header from "./component/Header.jsx";
import Section1 from "./component/Section1.jsx";
import Section2 from "./component/Section2.jsx";
import Section3 from "./component/Section3.jsx";

const App = () => {
    return (

        <div className="w-full bg-white">
            <Header/>
            <Section1/>
            <Section2 />
            <Section3 />
        </div>
    )
}
export default App
