import React from "react";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import customerFeedbackImg1 from "./../../assets/images/home-2/customer-feedback-1.png";
import customerFeedbackImg2 from "./../../assets/images/home-2/customer-feedback-2.png";
import customerFeedbackImg3 from "./../../assets/images/home-2/customer-feedback-3.png";
import fullStar from "./../../assets/images/home-2/full-star.svg";

const CustomerFeedback2 = () => {
  return (
    <>
      <div className="customers-feedback bg-texture bg-no-repeat bg-cover bg-center py-[140px] overflow-hidden fade-in">
        <div className="container">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 text-center mb-5 lg:mb-[70px]">
              <h2 className="subtitle font-satisfy font-normal text-Bright-Orange flex items-center justify-center gap-[15px] mb-[19px]">
                <span>
                  <svg
                    width="13"
                    height="30"
                    viewBox="0 0 13 30"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9.02392 28.6457L7.97935 17.6722C9.169 17.5219 10.2426 17.1711 11.1421 16.6701C12.3607 15.9518 13.0281 15.0165 12.9991 14.0144L12.9701 11.2919L12.4768 0.418535C12.4478 0.201403 12.1286 0.000973324 11.7224 0.000973324C11.2872 -0.0157292 10.939 0.184701 10.91 0.435238L10.5908 10.5903L7.66018 10.6071L7.25396 0.435238C7.22494 0.201404 6.87675 0.000973324 6.47053 0.000973324C6.00628 -0.0157292 5.62907 0.184701 5.62907 0.451941L5.3099 10.6071L2.3793 10.6238L1.94406 0.451941C1.91504 0.234808 1.59587 0.0343784 1.18965 0.0343784C0.754411 0.0176759 0.40622 0.218106 0.377205 0.468643L0 11.3253L0.0290154 14.0645C0.0290154 15.8349 2.23422 17.3215 5.1358 17.6889L4.43942 28.6624C4.43942 28.6847 4.43942 28.707 4.43942 28.7292C4.49745 29.4475 5.54202 30.032 6.81872 29.9986C8.0664 29.9819 9.08195 29.3639 9.02392 28.6457Z"
                      fill="#FB9015"
                    />
                  </svg>
                </span>
                Customer Feedback
              </h2>
              <h1 className="title font-plus-jakarta-sans font-semibold text-white split-collab">
                What Our Clients Say
              </h1>
            </div>

            <div className="col-span-12">
              <Swiper
                className="swiper customer-feedback2"
                slidesPerView={3}
                spaceBetween={26}
                loop={true}
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: true
                }}
                modules={[Autoplay]}
                breakpoints={{
                  1200: {
                    slidesPerView: 3
                  },
                  900: {
                    slidesPerView: 3
                  },
                  768: {
                    slidesPerView: 2
                  },
                  580: {
                    slidesPerView: 1
                  },
                  0: {
                    slidesPerView: 1
                  }
                }}
              >
                <SwiperSlide className="swiper-slide group">
                  <div className="img max-w-[100px] max-h-[100px] w-full h-full bg-texture bg-no-repeat bg-cover bg-center rounded-full relative top-[4rem] left-4 md:left-[30px]">
                    <img
                      className="w-full h-full p-[5px]"
                      src={customerFeedbackImg1}
                      alt=""
                    />
                  </div>
                  <div className="bg-Cyan pt-[36px] pb-[53px] px-[25px]">
                    <div className="flex items-center justify-end gap-2">
                      <ul className="flex items-center justify-start gap-2">
                        {[...Array(5)].map((index) => (
                          <li className="w-5 h-5 flex items-center justify-center text-white">
                            <img src={fullStar} alt="" />
                          </li>
                        ))}
                      </ul>
                    </div>
                    <h4 className="font-Playfair-Display font-bold text-[24px] leading-[31px] text-white mb-[10px] mt-10">
                      Courtney Henry
                    </h4>
                    <p className="font-jost font-normal text-[16px] leading-[23px] text-white mb-5 group-hover:text-Bright-Orange transition-all duration-700">
                      Tourist
                    </p>
                    <p className="font-jost font-normal text-[16px] leading-[28px] text-white">
                      Duis aute irure dolor in reprehenderit into volupjl tate
                      velit esse cillum dolore eu fugiat nulla partr iatur sunt
                      in culp qui officia deserunt mollit
                    </p>
                  </div>
                </SwiperSlide>
                <SwiperSlide className="swiper-slide group">
                  <div className="img max-w-[100px] max-h-[100px] w-full h-full bg-Deep-Teal rounded-full relative top-[4rem] left-4 md:left-[30px]">
                    <img
                      className="w-full h-full p-[5px]"
                      src={customerFeedbackImg2}
                      alt=""
                    />
                  </div>
                  <div className="bg-Cyan pt-[36px] pb-[53px] px-[25px]">
                    <div className="flex items-center justify-end gap-2">
                      <ul className="flex items-center justify-start gap-2">
                      {[...Array(5)].map((index) => (
                          <li className="w-5 h-5 flex items-center justify-center text-white">
                            <img src={fullStar} alt="" />
                          </li>
                        ))}
                      </ul>
                    </div>
                    <h4 className="font-Playfair-Display font-bold text-[24px] leading-[31px] text-white mb-[10px] mt-10">
                      Jacob Jones
                    </h4>
                    <p className="font-jost font-normal text-[16px] leading-[23px] text-white mb-5 group-hover:text-Bright-Orange transition-all duration-700">
                      Web Design
                    </p>
                    <p className="font-jost font-normal text-[16px] leading-[28px] text-white">
                      Duis aute irure dolor in reprehenderit into volupjl tate
                      velit esse cillum dolore eu fugiat nulla partr iatur sunt
                      in culp qui officia deserunt mollit
                    </p>
                  </div>
                </SwiperSlide>
                <SwiperSlide className="swiper-slide group">
                  <div className="img max-w-[100px] max-h-[100px] w-full h-full bg-Deep-Teal rounded-full relative top-[4rem] left-4 md:left-[30px]">
                    <img
                      className="w-full h-full p-[5px]"
                      src={customerFeedbackImg3}
                      alt=""
                    />
                  </div>
                  <div className="bg-Cyan pt-[36px] pb-[53px] px-[25px]">
                    <div className="flex items-center justify-end gap-2">
                      <ul className="flex items-center justify-start gap-2">
                      {[...Array(5)].map((index) => (
                          <li className="w-5 h-5 flex items-center justify-center text-white">
                            <img src={fullStar} alt="" />
                          </li>
                        ))}
                      </ul>
                    </div>
                    <h4 className="font-Playfair-Display font-bold text-[24px] leading-[31px] text-white mb-[10px] mt-10">
                      Silverster Scoot
                    </h4>
                    <p className="font-jost font-normal text-[16px] leading-[23px] text-white mb-5 group-hover:text-Bright-Orange transition-all duration-700">
                      Sr. UX/UI Designer
                    </p>
                    <p className="font-jost font-normal text-[16px] leading-[28px] text-white">
                      Duis aute irure dolor in reprehenderit into volupjl tate
                      velit esse cillum dolore eu fugiat nulla partr iatur sunt
                      in culp qui officia deserunt mollit
                    </p>
                  </div>
                </SwiperSlide>
                <SwiperSlide className="swiper-slide group">
                  <div className="img max-w-[100px] max-h-[100px] w-full h-full bg-texture bg-no-repeat bg-cover bg-center rounded-full relative top-[4rem] left-4 md:left-[30px]">
                    <img
                      className="w-full h-full p-[5px]"
                      src={customerFeedbackImg1}
                      alt=""
                    />
                  </div>
                  <div className="bg-Cyan pt-[36px] pb-[53px] px-[25px]">
                    <div className="flex items-center justify-end gap-2">
                      <ul className="flex items-center justify-start gap-2">
                        {[...Array(5)].map((index) => (
                          <li className="w-5 h-5 flex items-center justify-center text-white">
                            <img src={fullStar} alt="" />
                          </li>
                        ))}
                      </ul>
                    </div>
                    <h4 className="font-Playfair-Display font-bold text-[24px] leading-[31px] text-white mb-[10px] mt-10">
                      Courtney Henry
                    </h4>
                    <p className="font-jost font-normal text-[16px] leading-[23px] text-white mb-5 group-hover:text-Bright-Orange transition-all duration-700">
                      Tourist
                    </p>
                    <p className="font-jost font-normal text-[16px] leading-[28px] text-white">
                      Duis aute irure dolor in reprehenderit into volupjl tate
                      velit esse cillum dolore eu fugiat nulla partr iatur sunt
                      in culp qui officia deserunt mollit
                    </p>
                  </div>
                </SwiperSlide>
                <SwiperSlide className="swiper-slide group">
                  <div className="img max-w-[100px] max-h-[100px] w-full h-full bg-Deep-Teal rounded-full relative top-[4rem] left-4 md:left-[30px]">
                    <img
                      className="w-full h-full p-[5px]"
                      src={customerFeedbackImg2}
                      alt=""
                    />
                  </div>
                  <div className="bg-Cyan pt-[36px] pb-[53px] px-[25px]">
                    <div className="flex items-center justify-end gap-2">
                      <ul className="flex items-center justify-start gap-2">
                      {[...Array(5)].map((index) => (
                          <li className="w-5 h-5 flex items-center justify-center text-white">
                            <img src={fullStar} alt="" />
                          </li>
                        ))}
                      </ul>
                    </div>
                    <h4 className="font-Playfair-Display font-bold text-[24px] leading-[31px] text-white mb-[10px] mt-10">
                      Jacob Jones
                    </h4>
                    <p className="font-jost font-normal text-[16px] leading-[23px] text-white mb-5 group-hover:text-Bright-Orange transition-all duration-700">
                      Web Design
                    </p>
                    <p className="font-jost font-normal text-[16px] leading-[28px] text-white">
                      Duis aute irure dolor in reprehenderit into volupjl tate
                      velit esse cillum dolore eu fugiat nulla partr iatur sunt
                      in culp qui officia deserunt mollit
                    </p>
                  </div>
                </SwiperSlide>
                <SwiperSlide className="swiper-slide group">
                  <div className="img max-w-[100px] max-h-[100px] w-full h-full bg-Deep-Teal rounded-full relative top-[4rem] left-4 md:left-[30px]">
                    <img
                      className="w-full h-full p-[5px]"
                      src={customerFeedbackImg3}
                      alt=""
                    />
                  </div>
                  <div className="bg-Cyan pt-[36px] pb-[53px] px-[25px]">
                    <div className="flex items-center justify-end gap-2">
                      <ul className="flex items-center justify-start gap-2">
                      {[...Array(5)].map((index) => (
                          <li className="w-5 h-5 flex items-center justify-center text-white">
                            <img src={fullStar} alt="" />
                          </li>
                        ))}
                      </ul>
                    </div>
                    <h4 className="font-Playfair-Display font-bold text-[24px] leading-[31px] text-white mb-[10px] mt-10">
                      Silverster Scoot
                    </h4>
                    <p className="font-jost font-normal text-[16px] leading-[23px] text-white mb-5 group-hover:text-Bright-Orange transition-all duration-700">
                      Sr. UX/UI Designer
                    </p>
                    <p className="font-jost font-normal text-[16px] leading-[28px] text-white">
                      Duis aute irure dolor in reprehenderit into volupjl tate
                      velit esse cillum dolore eu fugiat nulla partr iatur sunt
                      in culp qui officia deserunt mollit
                    </p>
                  </div>
                </SwiperSlide>
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CustomerFeedback2;
