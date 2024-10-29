import React from "react";
import 'swiper/css';
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import leafImg from "../../assets/images/home-3/leaf.png";
import testimonialLeftImg from "../../assets/images/home-3/testimonial-left.png";
import testimonialImg from "../../assets/images/home-3/testimonial.png";

const Testimonials = () => {
  const slides = Array.from({ length: 3 }).map(
    (el, index) => `Slide ${index + 1}`
  );
  return (
    <>
      <div className="testimonials py-[70px] md:py-[140px] fade-in  overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 md:col-span-6 relative">
              <h2 className="subtitle font-jost font-medium text-Beer flex items-center justify-start gap-[15px] mb-[19px]">
                TESTIMONIALS
              </h2>
              <h1 className="skew-up title font-plus-jakarta-sans text-[45px] leading-[54px] font-bold text-white mb-[25px]">
                Our Valuable Customers Awesome Feedback
              </h1>
              <p className="font-jost font-normal text-[16px] leading-[28px] text-white">
                Completely reinvent worldwide testing procedures with
                cooperative initiatives to <br />
                leverage existing excellent best practices with functional
              </p>
              <div className="img absolute top-[11rem] left-[-10rem]">
                <img src={leafImg} alt="" />
              </div>
              <Swiper
                className="swiper testimonial hidden lg:block"
                slidesPerView={1}
                pagination={{ clickable: true }}
                loop={true}
                initialSlide={1}
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: true
                }}
                modules={[Autoplay, Pagination]}
              >
                {slides.map((index) => (
                  <SwiperSlide virtualIndex={index} className="swiper-slide bg-texture2 lg:bg-none bg-cover bg-center py-5 md:py-10 px-4 md:px-11 lg:px-0">
                    <div className="md:mb-[-8rem] md:ml-4 xl:ml-[30px]">
                      <img
                        className="w-[80] md:w-[150px] h-[80] md:h-[150px] rounded-[4px] object-cover mb-5"
                        src={testimonialImg}
                        alt=""
                      />
                    </div>
                    <div className="lg:bg-texture2 md:bg-cover md:bg-center md:py-10 md:px-5 xl:px-11 grid grid-cols-12 gap-4 xl:gap-x-[52px] items-end">
                      <div className="customer-profile col-span-12 md:col-span-4">
                        <h3 className="font-jost text-white font-medium text-[22px] leading-[28px]">
                          Antony Taylor
                        </h3>
                        <p className="font-jost text-Burnt-Orange font-normal text-[15px] leading-[26px]">
                          Founder &amp; CEO
                        </p>
                      </div>
                      <div className="customer-review col-span-12 md:col-span-7">
                        <h4 className="font-jost font-medium text-[18px] md:text-[22px] leading-[28px] text-white mb-[10px]">
                          “Quality Servies Good!”
                        </h4>
                        <p className="font-jost font-normal text-[12px] md:text-[14px] xl:text-[16px] leading-[28px] text-white">
                          Completely reinvent worldwide testing new proceds with
                          cooperative initiatives. Seemly leverage market
                          excellent best practices chains
                        </p>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
               

                {/* <div className="swiper-pagination"></div> */}
              </Swiper>
            </div>
            <div className="col-span-12 md:col-span-6">
              <div className="img w-full h-full max-h-[551px]">
                <img
                  className="w-full h-full"
                  src={testimonialLeftImg}
                  alt=""
                />
              </div>
            </div>
            <div className="col-span-12 block lg:hidden">
              <Swiper className="swiper testimonial">
              {slides.map((slideContent, index) => (
                  <SwiperSlide virtualIndex={index} className="swiper-slide bg-texture2 bg-cover bg-center py-5 md:py-10 px-4 md:px-11">
                    <div className="grid grid-cols-12 gap-4 gap-y-4 md:gap-x-6 text-wrap items-center">
                      <div className="customer-profile col-span-12 md:col-span-4">
                        <div className="">
                          <img
                            className="w-[80] h-[80] rounded-[4px] object-cover mb-5"
                            src={testimonialImg}
                            alt=""
                          />
                        </div>
                        <h3 className="font-jost text-white font-medium text-[22px] leading-[28px]">
                          Antony Taylor
                        </h3>
                        <p className="font-jost text-Burnt-Orange font-normal text-[15px] leading-[26px]">
                          Founder &amp; CEO
                        </p>
                      </div>
                      <div className="customer-review col-span-12 md:col-span-7">
                        <h4 className="font-jost font-medium text-[18px] md:text-[22px] leading-[28px] text-white mb-[10px]">
                          “Quality Servies Good!”
                        </h4>
                        <p className="font-jost font-normal text-[12px] md:text-[14px] xl:text-[16px] leading-[28px] text-white">
                          Completely reinvent worldwide testing new proceds with
                          cooperative initiatives. Seemly leverage market
                          excellent best practices chains
                        </p>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
                <div className="swiper-pagination"></div>
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Testimonials;
