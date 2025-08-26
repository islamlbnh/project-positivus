import React from 'react'

const Comment = () => {
    return (
        <div className="max-w-sm sm:ml-20 md:ml-60">
            <svg height="266"  className={"md:w-[606px] w-[450px] "} viewBox="0 0 606 266" fill="none" xmlns="http://www.w3.org/2000/svg">
            <mask id="path-1-inside-1_341_510" fill="white">
                <path fillRule="evenodd" clipRule="evenodd"
                      d="M45 0C20.1472 0 0 20.1472 0 45V192.952C0 217.805 20.1676 237.952 45.0204 237.952H56.3613L83 266L109.639 237.952H560.979C585.832 237.952 606 217.805 606 192.952V45C606 20.1472 585.853 0 561 0H45Z" />
            </mask>

            <path fillRule="evenodd" clipRule="evenodd"
                  d="M45 0C20.1472 0 0 20.1472 0 45V192.952C0 217.805 20.1676 237.952 45.0204 237.952H56.3613L83 266L109.639 237.952H560.979C585.832 237.952 606 217.805 606 192.952V45C606 20.1472 585.853 0 561 0H45Z"
                  fill="#191A23" />
            <path
                d="M56.3613 237.952L57.0864 237.264L56.7907 236.952H56.3613V237.952ZM83 266L82.2749 266.689L83 267.452L83.7251 266.689L83 266ZM109.639 237.952V236.952H109.209L108.914 237.264L109.639 237.952ZM0 45H1C1 20.6995 20.6995 1 45 1V0V-1C19.5949 -1 -1 19.595 -1 45H0ZM0 192.952H1V45H0H-1V192.952H0ZM45.0204 237.952V236.952C20.7193 236.952 1 217.252 1 192.952H0H-1C-1 218.358 19.6159 238.952 45.0204 238.952V237.952ZM56.3613 237.952V236.952H45.0204V237.952V238.952H56.3613V237.952ZM83 266L83.7251 265.311L57.0864 237.264L56.3613 237.952L55.6362 238.641L82.2749 266.689L83 266ZM109.639 237.952L108.914 237.264L82.2749 265.311L83 266L83.7251 266.689L110.364 238.641L109.639 237.952ZM560.979 237.952V236.952H109.639V237.952V238.952H560.979V237.952ZM606 192.952H605C605 217.252 585.281 236.952 560.979 236.952V237.952V238.952C586.384 238.952 607 218.358 607 192.952H606ZM606 45H605V192.952H606H607V45H606ZM561 0V1C585.3 1 605 20.6995 605 45H606H607C607 19.5949 586.405 -1 561 -1V0ZM45 0V1H561V0V-1H45V0Z"
                fill="#B9FF66" mask="url(#path-1-inside-1_341_510)" />


            <foreignObject x="50" y="40" width="500" height="180">
                <div xmlns="http://www.w3.org/1999/xhtml" style={{color: 'white', fontSize: '16px', fontFamily: 'Arial', textAlign: 'center', lineHeight: '1.4'}}>
                    We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts.
                    The team is professional, responsive, and truly cares about the success of our business.
                    We highly recommend Positivus to any company looking to grow their online presence.
                </div>
            </foreignObject>
            </svg>
            <div className="  text-left mx-18 min-w-sm  my-8 text-white">
                <div>John Smith</div>
                <div> Marketing Director at XYZ Corp </div>
            </div>
        </div>
    )
}
export default Comment
