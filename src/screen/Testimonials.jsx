import Comment from "@/components/ui/Comment.jsx";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/bundle';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const Testimonials = () => {
    return (
        <div className="md:max-w-6xl mx-4 md:mx-auto bg-[var(--dark)] py-8 rounded-2xl text-white my-20">
            <div className="relative max-w-6xl mx-4 my-20">

                <Swiper
                    // spaceBetween={400}
                    slidesPerView={2}
                    breakpoints={{
                        320: {       // 📱 Small phones
                            slidesPerView: 1,
                            spaceBetween: 300,
                        },
                        640: {       // 📱 Bigger phones
                            slidesPerView: 1,
                            spaceBetween: 300,
                        },
                        768: {       // 📲 Tablets
                            slidesPerView: 2,
                            spaceBetween: 350,
                        },
                        1024: {      // 💻 Laptops
                            slidesPerView: 2,
                            spaceBetween: 400,
                        },
                        1280: {      // 🖥️ Desktops
                            slidesPerView: 2,
                            spaceBetween: 400,
                        },
                    }}
                    modules={[Autoplay, Pagination, Navigation]}
                    loop={true}
                    autoplay={{ delay: 2000, disableOnInteraction: false }}
                    pagination={{
                        el: ".custom-pagination",
                        clickable: true,
                    }}
                    navigation={{
                        nextEl: ".custom-next",
                        prevEl: ".custom-prev",
                    }}
                    className={"mb-16"}

                >
                    <SwiperSlide id={"1"}><Comment/></SwiperSlide>
                    <SwiperSlide><Comment/></SwiperSlide>
                    <SwiperSlide><Comment/></SwiperSlide>
                    <SwiperSlide><Comment/></SwiperSlide>
                    <SwiperSlide><Comment/></SwiperSlide>
                </Swiper>

                <div className="custom-pagination flex justify-center mt-6 gap-2  p-2 rounded-full max-w-md mx-auto"></div>

                <div className="absolute bottom-0 left-1/4  transform  custom-prev cursor-pointer text-2xl">
                    ◀
                </div>
                <div className="absolute bottom-0 right-1/4 transform  custom-next cursor-pointer text-2xl">
                    ▶
                </div>


            </div>

        </div>
    )
}

export default Testimonials;
