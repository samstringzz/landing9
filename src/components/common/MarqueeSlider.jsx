import React from 'react';
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import foodSliderItem1 from "./../../assets/images/food-slider-item-1.png";
import foodSliderItem2 from "./../../assets/images/food-slider-item-2.png";
import foodSliderItem3 from "./../../assets/images/food-slider-item-3.png";
import foodSliderItem4 from "./../../assets/images/food-slider-item-4.png";
import foodSliderItem5 from "./../../assets/images/food-slider-item-5.png";
import foodSliderItem6 from "./../../assets/images/food-slider-item-6.png";

const MarqueeSlider = () => {
  return (
    <>
       <div className="grid grid-cols-12">
            {/* <!-- food image slider --> */}
            <div className="col-span-12">
            <Swiper
                className="marquee-slider"
                modules={[Autoplay]}
                slidesPerView={"auto"}
                centeredSlides={true}
                spaceBetween={0}
                loop={true} // Ensure loop mode only if enough slides
                speed={6000}
                autoplay={{delay: 1}}
                allowTouchMove={false}
                disableOnInteraction={true}
              >
                <SwiperSlide
                  className="swiper-slide wow overlay-anim zoom-effect overflow-hidden"
                  data-wow-duration=".5s"
                  data-wow-delay=".3s"
                >
                  <img src={foodSliderItem1} alt="" />
                </SwiperSlide>
                <SwiperSlide
                  className="swiper-slide wow overlay-anim zoom-effect overflow-hidden"
                  data-wow-duration=".5s"
                  data-wow-delay=".5s"
                >
                  <img src={foodSliderItem2} alt="" />
                </SwiperSlide>
                <SwiperSlide
                  className="swiper-slide wow overlay-anim zoom-effect overflow-hidden"
                  data-wow-duration=".5s"
                  data-wow-delay="1s"
                >
                  <img src={foodSliderItem3} alt="" />
                </SwiperSlide>
                <SwiperSlide
                  className="swiper-slide wow overlay-anim zoom-effect overflow-hidden"
                  data-wow-duration=".5s"
                  data-wow-delay="1.3s"
                >
                  <img src={foodSliderItem4} alt="" />
                </SwiperSlide>
                <SwiperSlide
                  className="swiper-slide wow overlay-anim zoom-effect overflow-hidden"
                  data-wow-duration=".5s"
                  data-wow-delay="1.5s"
                >
                  <img src={foodSliderItem5} alt="" />
                </SwiperSlide>
                <SwiperSlide
                  className="swiper-slide wow overlay-anim zoom-effect overflow-hidden"
                  data-wow-duration=".5s"
                  data-wow-delay="1.8s"
                >
                  <img src={foodSliderItem6} alt="" />
                </SwiperSlide>
                <SwiperSlide
                  className="swiper-slide wow overlay-anim zoom-effect overflow-hidden"
                  data-wow-duration=".5s"
                  data-wow-delay=".3s"
                >
                  <img src={foodSliderItem1} alt="" />
                </SwiperSlide>
                <SwiperSlide
                  className="swiper-slide wow overlay-anim zoom-effect overflow-hidden"
                  data-wow-duration=".5s"
                  data-wow-delay=".5s"
                >
                  <img src={foodSliderItem2} alt="" />
                </SwiperSlide>
                <SwiperSlide
                  className="swiper-slide wow overlay-anim zoom-effect overflow-hidden"
                  data-wow-duration=".5s"
                  data-wow-delay="1s"
                >
                  <img src={foodSliderItem3} alt="" />
                </SwiperSlide>
                <SwiperSlide
                  className="swiper-slide wow overlay-anim zoom-effect overflow-hidden"
                  data-wow-duration=".5s"
                  data-wow-delay="1.3s"
                >
                  <img src={foodSliderItem4} alt="" />
                </SwiperSlide>
                <SwiperSlide
                  className="swiper-slide wow overlay-anim zoom-effect overflow-hidden"
                  data-wow-duration=".5s"
                  data-wow-delay="1.5s"
                >
                  <img src={foodSliderItem5} alt="" />
                </SwiperSlide>
                <SwiperSlide
                  className="swiper-slide wow overlay-anim zoom-effect overflow-hidden"
                  data-wow-duration=".5s"
                  data-wow-delay="1.8s"
                >
                  <img src={foodSliderItem6} alt="" />
                </SwiperSlide>
              </Swiper>
            </div>
        </div>
    </>
  );
};

export default MarqueeSlider;