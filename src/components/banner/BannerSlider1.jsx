import React from "react";
import { Link } from "react-router-dom";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import heroBg from "./../../assets/images/home-1/hero-slider.png";

const BannerSlider1 = () => {
  return (
    <>
      <Swiper
        className="swiper banner-slider"
        slidesPerView={1}
        spaceBetween={20}
        pagination={{
          el: ".swiper-pagination",
          clickable: true
        }}
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: true
        }}
        modules={[Autoplay]}
      >
        <SwiperSlide className="swiper-slide banner-slider-item">
          <div className="pl-[66px] md:pl-[180px] lg:pl-[278px] xl:pl-[324px] relative z-10 py-[70px] md:py-[150px] lg:pt-[256px] lg:pb-[260px]">
            <p className="banner-subtitle flex items-center gap-[30px] font-satisfy text-[14px] md:text-[18px] xl:text-[24px] lg:text-[20px] xl:leading-[32px] lg:leading-[25px] text-International-Orange mb-4">
              <span>
                <svg
                  width="67"
                  height="12"
                  viewBox="0 0 67 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M66.7735 6L61 0.226497L55.2265 6L61 11.7735L66.7735 6ZM61 5L8.74228e-08 4.99999L-8.74228e-08 6.99999L61 7L61 5Z"
                    fill="#DF3F01"
                  />
                </svg>
              </span>
              Hi, I'm Alika Maya
            </p>
            <h1 className="banner-title font-plus-jakarta-sans font-bold text-[20px] sm:text-[40px] md:text-[60px] xl:text-[130px] lg:text-[60px] xl:leading-[145px] lg:leading-[65px] text-white mb-[30px] xl:mb-[88px] lg:mb-[40px]">
              Empowering Lives Through
              <br className="hidden sm:block" />
              Style & Inspiration
            </h1>
            <div className="flex items-center justify-start gap-x-2 md:gap-x-[27px]">
              <div className="banner-icon-text flex items-center gap-1 md:gap-[18px]">
                <div className="icon">
                  <svg
                    width="46"
                    height="46"
                    viewBox="0 0 46 46"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle cx="23" cy="23" r="23" fill="#DF3F01" />
                    <g clipPath="url(#clip0_1034_8236)">
                      <path
                        d="M17.5942 21.0885C15.6794 21.0885 14.1217 22.6463 14.1217 24.5611C14.1217 26.4758 15.6794 28.0336 17.5942 28.0336C19.509 28.0336 21.0667 26.4758 21.0667 24.5611C21.0667 22.6463 19.509 21.0885 17.5942 21.0885ZM17.5942 26.5737C16.4845 26.5737 15.5818 25.6707 15.5818 24.5611C15.5818 23.4514 16.4845 22.5484 17.5942 22.5484C18.7039 22.5484 19.6069 23.4514 19.6069 24.5611C19.6069 25.6707 18.7039 26.5737 17.5942 26.5737Z"
                        fill="white"
                      />
                      <path
                        d="M29.3229 21.0885C27.4081 21.0885 25.8502 22.6463 25.8502 24.5611C25.8502 26.4758 27.4081 28.0336 29.3229 28.0336C31.2375 28.0336 32.7954 26.4758 32.7954 24.5611C32.7954 22.6463 31.2377 21.0885 29.3229 21.0885ZM29.3229 26.5737C28.213 26.5737 27.3103 25.6707 27.3103 24.5611C27.3103 23.4514 28.213 22.5484 29.3229 22.5484C30.4326 22.5484 31.3354 23.4514 31.3354 24.5611C31.3354 25.6707 30.4326 26.5737 29.3229 26.5737Z"
                        fill="white"
                      />
                      <path
                        d="M36 17.9668H30.4096C28.7464 16.3513 26.1764 15.3945 23.4586 15.3945C20.8516 15.3945 18.2224 16.3741 16.5107 17.9668H11.0462L12.5352 20.3363C11.5775 21.4813 11 22.9549 11 24.5611C11 28.1972 13.9583 31.1553 17.5943 31.1553C19.474 31.1553 21.1723 30.3647 22.3745 29.0988L23.4586 31.6007L24.5426 29.0988C25.7449 30.3649 27.4433 31.1553 29.3229 31.1553C32.9589 31.1553 35.9172 28.1972 35.9172 24.5611C35.9172 22.9963 35.3689 21.5574 34.4549 20.4254L36 17.9668ZM28.1516 18.0709C26.1049 18.4394 24.3831 19.7557 23.4586 21.5474C22.5404 19.7681 20.836 18.4579 18.8079 18.0791C20.145 17.3042 21.8023 16.8544 23.4586 16.8544C25.193 16.8544 26.8449 17.2941 28.1516 18.0709ZM17.5943 29.6954C14.7632 29.6954 12.4601 27.3921 12.4601 24.5611C12.4601 21.73 14.7632 19.4269 17.5943 19.4269C20.4254 19.4269 22.7285 21.73 22.7285 24.5611C22.7285 27.3921 20.4254 29.6954 17.5943 29.6954ZM29.3229 29.6954C26.4919 29.6954 24.1886 27.3921 24.1886 24.5611C24.1886 21.73 26.4919 19.4269 29.3229 19.4269C32.1538 19.4269 34.4571 21.73 34.4571 24.5611C34.4571 27.3921 32.154 29.6954 29.3229 29.6954Z"
                        fill="white"
                      />
                      <path
                        d="M17.5943 23.7956C17.1722 23.7956 16.8289 24.139 16.8289 24.5611C16.8289 24.983 17.1722 25.3263 17.5943 25.3263C18.0164 25.3263 18.3597 24.983 18.3597 24.5611C18.3597 24.139 18.0164 23.7956 17.5943 23.7956Z"
                        fill="white"
                      />
                      <path
                        d="M29.3575 23.7956C28.9354 23.7956 28.592 24.139 28.592 24.5611C28.592 24.983 28.9354 25.3263 29.3575 25.3263C29.7796 25.3263 30.1229 24.983 30.1229 24.5611C30.1229 24.139 29.7796 23.7956 29.3575 23.7956Z"
                        fill="white"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_1034_8236">
                        <rect
                          width="25"
                          height="25"
                          fill="white"
                          transform="translate(11 11)"
                        />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
                <div className="content flex items-start justify-start flex-col gap-2">
                  <p className="font-jost font-medium text-[14px] md:text-[18px] leading-[26px] text-white p-0 m-0">
                    Tripadvisor
                  </p>
                  <span className="flex items-center gap-1 font-jost font-normal text-[10px] md:text-[13px] leading-[18px] text-white p-0 m-0">
                    <span>4.5</span>
                    <span>Trust Rating</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
          <img
            className="w-full h-full absolute top-0 left-0"
            src={heroBg}
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide className="swiper-slide banner-slider-item">
          <div className="pl-[66px] md:pl-[180px] lg:pl-[278px] xl:pl-[324px] relative z-10 py-[70px] md:py-[150px] lg:pt-[256px] lg:pb-[260px]">
            <p className="banner-subtitle flex items-center gap-[30px] font-satisfy text-[14px] md:text-[18px] xl:text-[24px] lg:text-[20px] xl:leading-[32px] lg:leading-[25px] text-International-Orange mb-4">
              <span>
                <svg
                  width="67"
                  height="12"
                  viewBox="0 0 67 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M66.7735 6L61 0.226497L55.2265 6L61 11.7735L66.7735 6ZM61 5L8.74228e-08 4.99999L-8.74228e-08 6.99999L61 7L61 5Z"
                    fill="#DF3F01"
                  />
                </svg>
              </span>
              Hi, I'm Alika Maya
            </p>
            <h1 className="banner-title font-plus-jakarta-sans font-bold text-[20px] sm:text-[40px] md:text-[60px] xl:text-[130px] lg:text-[60px] xl:leading-[145px] lg:leading-[65px] text-white mb-[30px] xl:mb-[88px] lg:mb-[40px]">
              Empowering Lives Through
              <br className="hidden sm:block" />
              Style & Inspiration
            </h1>
            <div className="flex items-center justify-start gap-x-2 md:gap-x-[27px]">
              <div className="banner-icon-text flex items-center gap-1 md:gap-[18px]">
                <div className="icon">
                  <svg
                    width="46"
                    height="46"
                    viewBox="0 0 46 46"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle cx="23" cy="23" r="23" fill="#DF3F01" />
                    <g clipPath="url(#clip0_1034_8236)">
                      <path
                        d="M17.5942 21.0885C15.6794 21.0885 14.1217 22.6463 14.1217 24.5611C14.1217 26.4758 15.6794 28.0336 17.5942 28.0336C19.509 28.0336 21.0667 26.4758 21.0667 24.5611C21.0667 22.6463 19.509 21.0885 17.5942 21.0885ZM17.5942 26.5737C16.4845 26.5737 15.5818 25.6707 15.5818 24.5611C15.5818 23.4514 16.4845 22.5484 17.5942 22.5484C18.7039 22.5484 19.6069 23.4514 19.6069 24.5611C19.6069 25.6707 18.7039 26.5737 17.5942 26.5737Z"
                        fill="white"
                      />
                      <path
                        d="M29.3229 21.0885C27.4081 21.0885 25.8502 22.6463 25.8502 24.5611C25.8502 26.4758 27.4081 28.0336 29.3229 28.0336C31.2375 28.0336 32.7954 26.4758 32.7954 24.5611C32.7954 22.6463 31.2377 21.0885 29.3229 21.0885ZM29.3229 26.5737C28.213 26.5737 27.3103 25.6707 27.3103 24.5611C27.3103 23.4514 28.213 22.5484 29.3229 22.5484C30.4326 22.5484 31.3354 23.4514 31.3354 24.5611C31.3354 25.6707 30.4326 26.5737 29.3229 26.5737Z"
                        fill="white"
                      />
                      <path
                        d="M36 17.9668H30.4096C28.7464 16.3513 26.1764 15.3945 23.4586 15.3945C20.8516 15.3945 18.2224 16.3741 16.5107 17.9668H11.0462L12.5352 20.3363C11.5775 21.4813 11 22.9549 11 24.5611C11 28.1972 13.9583 31.1553 17.5943 31.1553C19.474 31.1553 21.1723 30.3647 22.3745 29.0988L23.4586 31.6007L24.5426 29.0988C25.7449 30.3649 27.4433 31.1553 29.3229 31.1553C32.9589 31.1553 35.9172 28.1972 35.9172 24.5611C35.9172 22.9963 35.3689 21.5574 34.4549 20.4254L36 17.9668ZM28.1516 18.0709C26.1049 18.4394 24.3831 19.7557 23.4586 21.5474C22.5404 19.7681 20.836 18.4579 18.8079 18.0791C20.145 17.3042 21.8023 16.8544 23.4586 16.8544C25.193 16.8544 26.8449 17.2941 28.1516 18.0709ZM17.5943 29.6954C14.7632 29.6954 12.4601 27.3921 12.4601 24.5611C12.4601 21.73 14.7632 19.4269 17.5943 19.4269C20.4254 19.4269 22.7285 21.73 22.7285 24.5611C22.7285 27.3921 20.4254 29.6954 17.5943 29.6954ZM29.3229 29.6954C26.4919 29.6954 24.1886 27.3921 24.1886 24.5611C24.1886 21.73 26.4919 19.4269 29.3229 19.4269C32.1538 19.4269 34.4571 21.73 34.4571 24.5611C34.4571 27.3921 32.154 29.6954 29.3229 29.6954Z"
                        fill="white"
                      />
                      <path
                        d="M17.5943 23.7956C17.1722 23.7956 16.8289 24.139 16.8289 24.5611C16.8289 24.983 17.1722 25.3263 17.5943 25.3263C18.0164 25.3263 18.3597 24.983 18.3597 24.5611C18.3597 24.139 18.0164 23.7956 17.5943 23.7956Z"
                        fill="white"
                      />
                      <path
                        d="M29.3575 23.7956C28.9354 23.7956 28.592 24.139 28.592 24.5611C28.592 24.983 28.9354 25.3263 29.3575 25.3263C29.7796 25.3263 30.1229 24.983 30.1229 24.5611C30.1229 24.139 29.7796 23.7956 29.3575 23.7956Z"
                        fill="white"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_1034_8236">
                        <rect
                          width="25"
                          height="25"
                          fill="white"
                          transform="translate(11 11)"
                        />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
                <div className="content flex items-start justify-start flex-col gap-2">
                  <p className="font-jost font-medium text-[14px] md:text-[18px] leading-[26px] text-white p-0 m-0">
                    Tripadvisor
                  </p>
                  <span className="flex items-center gap-1 font-jost font-normal text-[10px] md:text-[13px] leading-[18px] text-white p-0 m-0">
                    <span>4.5</span>
                    <span>Trust Rating</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
          <img
            className="w-full h-full absolute top-0 left-0"
            src={heroBg}
            alt=""
          />
        </SwiperSlide>

      </Swiper>
    </>
  );
};

export default BannerSlider1;
