import React from "react";
import bestFoodMenu1 from "./../../assets/images/home-3/best-food-menu-1.png";
import bestFoodMenu2 from "./../../assets/images/home-3/best-food-menu-2.png";
import bestFoodMenu3 from "./../../assets/images/home-3/best-food-menu-3.png";
import bestFoodMenu4 from "./../../assets/images/home-3/best-food-menu-4.png";
import shape from "./../../assets/images/shape.png";

const BestFoodMenu2 = () => {
  return (
    <>
      <div className="best-food-menu-wrapper pb-0 lg:pb-[140px] relative fade-in  overflow-hidden">
        <div className="img absolute top-0 xl:top-[8rem] left-0 h-[78rem] w-full">
          <img
            className="w-full h-full"
            src={shape}
            alt=""
          />
        </div>
        <div className="container">
          <div className="grid grid-cols-12 md:gap-x-[60px]">
            <div className="col-span-12 text-center mb-[73px]">
              <h2 className="subtitle font-satisfy font-normal text-Beer flex items-center justify-center gap-[15px] mb-[19px]">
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
                      fill="#DD5903"
                    />
                  </svg>
                </span>
                BEST FOOD MENU
              </h2>
              <h1 className="skew-up title font-plus-jakarta-sans font-semibold text-white">
                Choose Your Best Menus
              </h1>
            </div>
            <div className="col-span-12 lg:col-span-3">
              <div className="img max-h-[469px] max-w-[375px] w-full h-full pb-[47px] relative group mx-auto wow slideInUp">
                <img
                  className="w-full h-full relative z-[1]"
                  src={bestFoodMenu1}
                  alt=""
                />
                <img
                  className="w-full h-full max-h-[422px] absolute top-[-1.1rem] left-[1.2rem] group-hover:top-[1.1rem] group-hover:left-[-1.2rem] transition-all ease-linear duration-300"
                  src={bestFoodMenu2}
                  alt=""
                />
              </div>
            </div>
            <div className="col-span-12 lg:col-span-6">
              <div className="mb-6 wow slideInUp" data-wow-duration="2s">
                <h4 className="font-plus-jakarta-sans font-semibold lg:text-[20px] xl:text-[24px] leading-[30px] text-white mb-[15px]">
                  Cachapas Queso
                </h4>
                <p className="font-plus-jakarta-sans font-normal text-base leading-[20px] text-white mb-[5px]">
                  Chilled tomato, cucumber, garlic,red pepper soup.
                </p>
                <p className="relative font-plus-jakarta-sans font-semibold lg:text-[20px] xl:text-[24px] leading-[30px] text-Beer text-right before:dashed-border3">
                  <span className="bg-Deep-Teal relative pl-2">$120</span>
                </p>
              </div>
              <div className="mb-6 wow slideInUp" data-wow-duration="3s">
                <h4 className="font-plus-jakarta-sans font-semibold lg:text-[20px] xl:text-[24px] leading-[30px] text-white mb-[15px]">
                  Perica Arepa
                </h4>
                <p className="font-plus-jakarta-sans font-normal text-base leading-[20px] text-white mb-[5px]">
                  Chilled tomato, cucumber, garlic,red pepper soup.
                </p>
                <p className="relative font-plus-jakarta-sans font-semibold lg:text-[20px] xl:text-[24px] leading-[30px] text-Beer text-right before:dashed-border3">
                  <span className="bg-Deep-Teal relative pl-2">$160</span>
                </p>
              </div>
              <div className="mb-6 wow slideInUp" data-wow-duration="4s">
                <h4 className="font-plus-jakarta-sans font-semibold lg:text-[20px] xl:text-[24px] leading-[30px] text-white mb-[15px]">
                  Schezwan Noodles
                </h4>
                <p className="font-plus-jakarta-sans font-normal text-base leading-[20px] text-white mb-[5px]">
                  Chilled tomato, cucumber, garlic,red pepper soup.
                </p>
                <p className="relative font-plus-jakarta-sans font-semibold lg:text-[20px] xl:text-[24px] leading-[30px] text-Beer text-right before:dashed-border3">
                  <span className="bg-Deep-Teal relative pl-2">$90</span>
                </p>
              </div>
              <div className="mb-6 wow slideInUp" data-wow-duration="5s">
                <h4 className="font-plus-jakarta-sans font-semibold lg:text-[20px] xl:text-[24px] leading-[30px] text-white mb-[15px]">
                  Coconut Chia Bowl
                </h4>
                <p className="font-plus-jakarta-sans font-normal text-base leading-[20px] text-white mb-[5px]">
                  Chilled tomato, cucumber, garlic,red pepper soup.
                </p>
                <p className="relative font-plus-jakarta-sans font-semibold lg:text-[20px] xl:text-[24px] leading-[30px] text-Beer text-right before:dashed-border3">
                  <span className="bg-Deep-Teal relative pl-2">$320</span>
                </p>
              </div>
              <div className="mb-6 wow slideInUp" data-wow-duration="6s">
                <h4 className="font-plus-jakarta-sans font-semibold lg:text-[20px] xl:text-[24px] leading-[30px] text-white mb-[15px]">
                  Gazpacho
                </h4>
                <p className="font-plus-jakarta-sans font-normal text-base leading-[20px] text-white mb-[5px]">
                  Chilled tomato, cucumber, garlic,red pepper soup.
                </p>
                <p className="relative font-plus-jakarta-sans font-semibold lg:text-[20px] xl:text-[24px] leading-[30px] text-Beer text-right before:dashed-border3">
                  <span className="bg-Deep-Teal relative pl-2">$170</span>
                </p>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-3">
              <div className="img w-full h-full max-h-[571px] max-w-[375px] relative group mx-auto  wow slideInDown">
                <img
                  className="w-full h-full"
                  src={bestFoodMenu3}
                  alt=""
                />
                <img
                  className="w-full h-full absolute top-[-1.1rem] left-[1.2rem] group-hover:top-[1.1rem] group-hover:left-[-1.2rem] transition-all ease-linear duration-300"
                  src={bestFoodMenu4}
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BestFoodMenu2;
