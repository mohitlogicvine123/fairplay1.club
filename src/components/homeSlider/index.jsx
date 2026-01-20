import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const HomeSlider = () => {
  const slides = [
    "/assets/img/slider-1.png",
    "/assets/img/slider-2.webp",
    "/assets/img/slider-3.webp",
    "/assets/img/slider-4.webp",
    "/assets/img/slider-5.webp",
    "/assets/img/slider-6.webp",
    "/assets/img/slider-7.png",
    "/assets/img/slider-8.webp",
    "/assets/img/slider-9.webp",
    "/assets/img/slider-10.png",
    "/assets/img/slider-11.png",
    "/assets/img/slider-12.webp",
  ];

  return (
    <div className="w-full">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        loop={true}
        centeredSlides={true}
        spaceBetween={5}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          0: {
            slidesPerView: 1.5,   // 📱 mobile
          },
          640: {
            slidesPerView: 1,     // tablet
          },
          1024: {
            slidesPerView: 1,     // desktop
          },
        }}
        className="homeSwiper"
      >
        {slides.map((img, index) => (
          <SwiperSlide key={index}>
            <img
              src={img}
              alt={`slide-${index}`}
              className="w-full md:h-[420px] object-cover max-md:border border-white max-md:rounded-[6px]"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HomeSlider;
