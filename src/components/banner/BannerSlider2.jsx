import React from "react";
import { Link } from "react-router-dom";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import heroBg from "./../../assets/images/home-3/hero-bg.png";

const BannerSlider2 = () => {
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
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev"
        }}
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: true
        }}
        modules={[Navigation, Autoplay]} // Pass the modules here
      >
        <SwiperSlide className="swiper-slide banner-slider-item flex items-center justify-center">
          <div className="bg-black/60 w-full h-full text-center relative z-10 py-[70px] md:py-[150px] lg:pt-[256px] lg:pb-[260px]">
            <p className="banner-subtitle flex items-center justify-center text-center gap-[30px] font-satisfy text-[14px] md:text-[18px] xl:text-[24px] lg:text-[20px] xl:leading-[32px] lg:leading-[25px] text-Beer mb-4">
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
                    fill="#DD5903"
                  />
                </svg>
              </span>
              The flavors of life are just a bite away
            </p>
            <h1 className="banner-title  split-collab font-plus-jakarta-sans font-extrabold text-[20px] sm:text-[40px] md:text-[60px] xl:text-[110px] lg:text-[60px] xl:leading-[145px] lg:leading-[65px] text-white mb-[30px] xl:mb-[88px] lg:mb-[40px] capitalize">
              hot buffalo and <br /> chicken burger
            </h1>
            <div className="flex items-center justify-center gap-x-2 md:gap-x-[27px]">
              <Link
                to="blog-details.html"
                className="btn inline-flex items-center justify-center gap-[7px] bg-Beer px-[12px] md:px-[41px] rounded-md font-jost font-medium md:font-semibold text-[12px] md:text-[16px] xl:text-[18px] lg:text-[16px] leading-[38px] xl:leading-[58px] lg:leading-[45px] text-white"
              >
                <span className="btn__ink"></span>
                <div className="btn__inner">Order Now</div>
                <span>
                  <svg
                    width="7"
                    height="11"
                    viewBox="0 0 7 11"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6.23096 5.78125L1.66846 10.4062C1.51221 10.5625 1.26221 10.5625 1.13721 10.4062L0.512207 9.78125C0.355957 9.625 0.355957 9.40625 0.512207 9.25L4.19971 5.5L0.512207 1.78125C0.355957 1.625 0.355957 1.375 0.512207 1.25L1.13721 0.625C1.26221 0.46875 1.51221 0.46875 1.66846 0.625L6.23096 5.25C6.38721 5.40625 6.38721 5.625 6.23096 5.78125Z"
                      fill="white"
                    />
                  </svg>
                </span>
              </Link>
              <div className="banner-icon-text flex items-center gap-1 md:gap-[18px]">
                <div className="icon">
                  <svg
                    width="46"
                    height="46"
                    viewBox="0 0 46 46"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle cx="23" cy="23" r="23" fill="#DD5903" />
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
        <SwiperSlide className="swiper-slide banner-slider-item flex items-center justify-center">
          <div className="bg-black/60 w-full h-full text-center relative z-10 py-[70px] md:py-[150px] lg:pt-[256px] lg:pb-[260px]">
            <p className="banner-subtitle flex items-center justify-center text-center gap-[30px] font-satisfy text-[14px] md:text-[18px] xl:text-[24px] lg:text-[20px] xl:leading-[32px] lg:leading-[25px] text-Beer mb-4">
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
                    fill="#DD5903"
                  />
                </svg>
              </span>
              The flavors of life are just a bite away
            </p>
            <h1 className="banner-title  split-collab font-plus-jakarta-sans font-extrabold text-[20px] sm:text-[40px] md:text-[60px] xl:text-[110px] lg:text-[60px] xl:leading-[145px] lg:leading-[65px] text-white mb-[30px] xl:mb-[88px] lg:mb-[40px] capitalize">
              hot buffalo and <br /> chicken burger
            </h1>
            <div className="flex items-center justify-center gap-x-2 md:gap-x-[27px]">
              <Link
                to="blog-details.html"
                className="btn inline-flex items-center justify-center gap-[7px] bg-Beer px-[12px] md:px-[41px] rounded-md font-jost font-medium md:font-semibold text-[12px] md:text-[16px] xl:text-[18px] lg:text-[16px] leading-[38px] xl:leading-[58px] lg:leading-[45px] text-white"
              >
                <span className="btn__ink"></span>
                <div className="btn__inner">Order Now</div>
                <span>
                  <svg
                    width="7"
                    height="11"
                    viewBox="0 0 7 11"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6.23096 5.78125L1.66846 10.4062C1.51221 10.5625 1.26221 10.5625 1.13721 10.4062L0.512207 9.78125C0.355957 9.625 0.355957 9.40625 0.512207 9.25L4.19971 5.5L0.512207 1.78125C0.355957 1.625 0.355957 1.375 0.512207 1.25L1.13721 0.625C1.26221 0.46875 1.51221 0.46875 1.66846 0.625L6.23096 5.25C6.38721 5.40625 6.38721 5.625 6.23096 5.78125Z"
                      fill="white"
                    />
                  </svg>
                </span>
              </Link>
              <div className="banner-icon-text flex items-center gap-1 md:gap-[18px]">
                <div className="icon">
                  <svg
                    width="46"
                    height="46"
                    viewBox="0 0 46 46"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle cx="23" cy="23" r="23" fill="#DD5903" />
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

        {/* Navigation */}
        <div className="swiper-button-prev border w-10 md:!w-[66px] h-10 md:!h-[66px] rounded-full hover:bg-white group lg:!left-[120px] xl:!left-[183px]">
          <svg
          className="!w-5"
            width="14"
            height="12"
            viewBox="0 0 14 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              className="group-hover:fill-Beer"
              d="M0.223772 5.27955L5.27967 0.223543C5.42399 0.0792188 5.61635 0 5.82145 0C6.02678 0 6.21902 0.0793326 6.36335 0.223543L6.82238 0.682693C6.96659 0.82679 7.04604 1.01926 7.04604 1.22448C7.04604 1.42958 6.96659 1.62854 6.82238 1.77264L3.87285 4.72866H13.2437C13.6662 4.72866 14 5.05942 14 5.48203V6.13115C14 6.55376 13.6662 6.91788 13.2437 6.91788H3.83939L6.82227 9.8904C6.96648 10.0347 7.04593 10.222 7.04593 10.4272C7.04593 10.6322 6.96648 10.8221 6.82227 10.9663L6.36323 11.424C6.21891 11.5683 6.02667 11.647 5.82134 11.647C5.61623 11.647 5.42388 11.5673 5.27955 11.423L0.223659 6.3671C0.0789928 6.22232 -0.000566483 6.02905 1.90735e-06 5.82361C-0.000452995 5.61748 0.0789928 5.4241 0.223772 5.27955Z"
              fill="white"
            />
          </svg>
        </div>
        <div className="swiper-button-next border w-10 md:!w-[66px] h-10 md:!h-[66px] rounded-full hover:bg-white group lg:!right-[120px] xl:!right-[183px]">
          <svg
            className="rotate-180 !w-5"
            width="14"
            height="12"
            viewBox="0 0 14 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              className="group-hover:fill-Beer"
              d="M0.223772 5.27955L5.27967 0.223543C5.42399 0.0792188 5.61635 0 5.82145 0C6.02678 0 6.21902 0.0793326 6.36335 0.223543L6.82238 0.682693C6.96659 0.82679 7.04604 1.01926 7.04604 1.22448C7.04604 1.42958 6.96659 1.62854 6.82238 1.77264L3.87285 4.72866H13.2437C13.6662 4.72866 14 5.05942 14 5.48203V6.13115C14 6.55376 13.6662 6.91788 13.2437 6.91788H3.83939L6.82227 9.8904C6.96648 10.0347 7.04593 10.222 7.04593 10.4272C7.04593 10.6322 6.96648 10.8221 6.82227 10.9663L6.36323 11.424C6.21891 11.5683 6.02667 11.647 5.82134 11.647C5.61623 11.647 5.42388 11.5673 5.27955 11.423L0.223659 6.3671C0.0789928 6.22232 -0.000566483 6.02905 1.90735e-06 5.82361C-0.000452995 5.61748 0.0789928 5.4241 0.223772 5.27955Z"
              fill="white"
            />
          </svg>
        </div>
      </Swiper>
    </>
  );
};

export default BannerSlider2;
