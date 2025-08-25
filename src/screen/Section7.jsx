import React from 'react'
import Comment from "@/common/Comment.jsx";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/bundle';
const Section7 = () => {
    return (
        <div className="max-w-6xl mx-auto  bg-[var(--dark)] p-20 rounded-2xl text-white flex flex-wrap justify-between items-center">
            <div className="flex max-w-6xl   gap-10 mx-4 my-20 overflow-auto">

                <Swiper
                    spaceBetween={300}
                    slidesPerView={2}
                    modules={[Autoplay]}
                    loop={true}
                    autoplay={{ delay: 2000, disableOnInteraction: false }}


                >
                    <SwiperSlide id={"2"}><Comment/></SwiperSlide>
                    <SwiperSlide ><Comment/></SwiperSlide>
                    <SwiperSlide><Comment/></SwiperSlide>
                    <SwiperSlide><Comment/></SwiperSlide>
                    <SwiperSlide><Comment/></SwiperSlide>

                </Swiper>


            </div>

        </div>
    )
}
export default Section7