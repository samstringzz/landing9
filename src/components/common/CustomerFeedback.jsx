// Import Swiper React components and styles
import React from "react";
import "swiper/css";
import "swiper/css/navigation";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import img1 from "./../../assets/images/home-1/meet-our-exclusive-1.png";
import img2 from "./../../assets/images/home-1/meet-our-exclusive-2.png";

const CustomerFeedback = () => {
  // Array of slide data
  const slides = [
    { id: 1, name: "Antony Taylor", title: "Senior Chef", img: img1 },
    { id: 2, name: "Antony Taylor", title: "Senior Chef", img: img2 }
  ];

  const adjustedSlides = slides.length < 5 ? [...slides, ...slides] : slides;

  return (
    <>
      <div className="meet-our-exclusive bg-shape bg-no-repeat bg-cover bg-center py-[70px] md:pt-[140px] md:pb-[139px] overflow-hidden fade-in">
        <div className="container">
          <div className="grid grid-cols-12 gap-x-6">
            <div className="col-span-12 text-center mb-[70px]">
              <h2 className="section-subtitle font-satisfy font-normal subtitle text-International-Orange flex items-center justify-center gap-[15px]">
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
                      fill="#DF3F01"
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
              <div className="customer-feedback">
                <Swiper
                  modules={[Autoplay, Navigation]}
                  slidesPerView={2}
                  spaceBetween={26}
                  loop={true} // Ensure loop mode only if enough slides
                  autoplay={{
                    delay: 2500,
                    disableOnInteraction: true
                  }}
                  breakpoints={{
                    1200: { slidesPerView: 2 },
                    900: { slidesPerView: 2 },
                    768: { slidesPerView: 1 },
                    580: { slidesPerView: 1 },
                    0: { slidesPerView: 1 }
                  }}
                  navigation
                >
                  {adjustedSlides.map((slide, index) => (
                    <SwiperSlide
                      className={`${slide.id & 2 ? "reverse-layout" : ""}`}
                      key={slide.id}
                    >
                      <div className="bg-Dark-Cyan-Green py-5 xl:py-10 px-5 xl:px-11 grid grid-cols-12 gap-y-4 lg:gap-x-4 xl:gap-x-[49px]">
                        <div className="customer-review col-span-12 md:col-span-7">
                          <span>
                            <svg
                              width="34"
                              height="26"
                              viewBox="0 0 34 26"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M25.5202 25.625C20.862 25.625 17.4994 21.7793 17.4995 16.0851C17.5293 7.8118 23.7488 1.96232 32.7213 0.838982C33.5537 0.734764 33.8747 1.88791 33.1081 2.22877C29.6653 3.75964 27.9265 5.70224 27.7019 7.62503C27.5341 9.06158 28.315 10.32 29.2956 10.5556C31.8378 11.1665 33.541 14.3323 33.541 17.6042C33.541 22.034 29.95 25.625 25.5202 25.625Z"
                                fill="#DF3F01"
                              />
                              <path
                                d="M8.0202 25.625C3.36198 25.625 -0.00063324 21.7793 -0.000520706 16.0851C0.0293121 7.8118 6.24879 1.96232 15.2213 0.838982C16.0537 0.734764 16.3747 1.88791 15.6081 2.22877C12.1653 3.75964 10.4265 5.70224 10.2019 7.62503C10.0341 9.06158 10.8151 10.32 11.7956 10.5556C14.3378 11.1665 16.041 14.3323 16.041 17.6042C16.041 22.034 12.45 25.625 8.0202 25.625Z"
                                fill="#DF3F01"
                              />
                            </svg>
                          </span>
                          <p className="font-jost font-medium text-[12px] md:text-[14px] xl:text-[16px] leading-5 md:leading-[30px] py-2 lg:py-[15px] xl:py-[22px] text-white">
                            Alignment refers to the practice of arranging visual
                            elements on pages such as text, shapes, images, menu
                            items, and CTA buttons foundation upon which
                            designers gather
                          </p>
                          <span className="flex items-center justify-end">
                            <svg
                              width="35"
                              height="35"
                              viewBox="0 0 35 35"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <g clipPath="url(#clip0_1034_7624)">
                                <path
                                  d="M9.4798 30.625C14.138 30.625 17.5006 26.7793 17.5005 21.0851C17.4707 12.8118 11.2512 6.96232 2.27871 5.83898C1.44628 5.73476 1.12531 6.88791 1.89187 7.22877C5.33469 8.75964 7.07349 10.7022 7.29808 12.625C7.46588 14.0616 6.68495 15.32 5.70436 15.5556C3.16222 16.1665 1.45896 19.3323 1.45896 22.6042C1.45896 27.034 5.05001 30.625 9.4798 30.625Z"
                                  fill="#DF3F01"
                                />
                                <path
                                  d="M26.9798 30.625C31.638 30.625 35.0006 26.7793 35.0005 21.0851C34.9707 12.8118 28.7512 6.96232 19.7787 5.83898C18.9463 5.73476 18.6253 6.88791 19.3919 7.22877C22.8347 8.75964 24.5735 10.7022 24.7981 12.625C24.9659 14.0616 24.1849 15.32 23.2044 15.5556C20.6622 16.1665 18.959 19.3323 18.959 22.6042C18.959 27.034 22.55 30.625 26.9798 30.625Z"
                                  fill="#DF3F01"
                                />
                              </g>
                              <defs>
                                <clipPath id="clip0_1034_7624">
                                  <rect
                                    width="35"
                                    height="35"
                                    fill="white"
                                    transform="matrix(1 0 0 -1 0 35)"
                                  />
                                </clipPath>
                              </defs>
                            </svg>
                          </span>
                        </div>
                        <div className="dashed col-span-12 md:col-span-1">
                          <span className="block w-full md:w-[.5px] border border-dashed border-International-Orange h-[.5px] md:h-full"></span>
                        </div>
                        <div className="customer-profile col-span-12 md:col-span-4">
                          <div className="mb-6">
                            <img
                              className="w-[60px] lg:w-[80px] xl:w-[100px] h-[60px] lg:h-[80px] xl:h-[100px] rounded-full object-cover"
                              src={slide.img}
                              alt={slide.name}
                            />
                          </div>
                          <h3 className="font-plus-jakarta-sans text-white font-semibold leading-[25px]">
                            {slide.name}
                          </h3>
                          <p className="font-plus-jakarta-sans text-white font-normal text-base leading-[26px] mb-6">
                            {slide.title}
                          </p>
                          <ul className="flex items-center justify-start gap-2">
                            {[...Array(5)].map((index) => (
                              <li
                                key={index}
                                className="bg-Amber w-5 h-5 flex items-center justify-center text-white"
                              >
                                <i className="fa-solid fa-star"></i>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CustomerFeedback;
