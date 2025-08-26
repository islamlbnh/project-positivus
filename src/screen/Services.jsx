import Card from "@/components/ui/Card.jsx";
import services from "../db/Serivces.js";

const Services = () => {
    return (
        <section className="max-w-6xl mx-auto my-20">
            <div className="flex gap-10 mx-4 my-20" >
                <h1 className="header  text-4xl font-medium"> Services</h1>
                <p className="flex max-w-xl text-lg">At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:</p>
                </div>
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

export default Services;
