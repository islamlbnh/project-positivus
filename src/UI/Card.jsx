import React from 'react'

const Card = ({header1,header2,img}) => {
    return (
        <div className="flex bg-[var(--grey)] box-services flex-col items-center md:items-stretch  md:flex-row md:justify-between  mx-4">
            <div className="flex flex-col justify-between">
            <div className="w-fit">
                <h1 className="header text-3xl font-medium">{header1}</h1>
                <h1  className="header text-3xl font-medium">{header2}</h1>
            </div>
            <div className="flex gap-2 items-center mt-2 text-xl" >
                <img src="/src/assets/Arrow.svg" alt="arrow"  className="rounded-full bg-[var(--dark)] p-2"/>
                <h3>Learn more</h3>
            </div>

            </div>
            <div>
                <img src={img} alt="img" className="h-full ml-4" />

            </div>
        </div>
    )
}
export default Card
