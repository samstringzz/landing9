import React from "react";
import { Link } from "react-router-dom";
import pizza from "./../../assets/images/home-2/pizza.png";
import pizzon1 from "./../../assets/images/home-2/pizzon-1.png";
import pizzon2 from "./../../assets/images/home-2/pizzon-2.png";
import pizzon3 from "./../../assets/images/home-2/pizzon-3.png";

const FreshPizzion = () => {
  return (
    <>
      <div className="fresh-pizzion pt-[140px] pb-[160px] relative fade-in overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-12 lg:gap-x-[94px]">
            <div className="img-1 absolute bottom-[-16rem] right-0">
              <img src={pizza} alt="" />
            </div>
            <div className="col-span-12 text-center">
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
                Fresh From Pizzon
              </h2>
              <h1 className="font-plus-jakarta-sans font-semibold text-white mb-[57px] title skew-up">
                Our Delicious Pizzas
              </h1>
            </div>
            <div className="col-span-12 lg:col-span-4 text-center mb-[124px] lg:mb-0">
              <div
                className="img w-[278px] h-[279px] mb-[15px] mx-auto relative wow overlay-anim zoom-effect overflow-hidden"
                data-wow-duration="2s"
                data-wow-delay="1s"
              >
                <img
                  className="w-full h-full"
                  src={pizzon1}
                  alt=""
                />
              </div>
              <h4 className="font-plus-jakarta-sans the-best-food-title text-white mb-[15px]">
                Half And Half Pizza
              </h4>
              <p className="font-jost font-normal the-best-food-desc text-white mb-[10px]">
                Integer vitae enim vel nisi feugiat ultricies. Phasellus
                hendrerit pharetra posuere...
              </p>
              <span className="font-jost font-normal the-best-food-title text-white mb-5 block">
                $55.00
              </span>
              <Link
                className="btn border border-Bright-Orange inline-flex items-center justify-center gap-[7px] font-jost font-semibold the-best-food-desc leading-[50px] text-Bright-Orange px-[31px] rounded-[6px]"
                to="shop-details.html"
              >
                <span className="btn__ink"></span>
                <div className="btn__inner">Select Options</div>
                <span>
                  <svg
                    width="7"
                    height="11"
                    viewBox="0 0 7 11"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6.34375 5.78125L1.78125 10.4062C1.625 10.5625 1.375 10.5625 1.25 10.4062L0.625 9.78125C0.46875 9.625 0.46875 9.40625 0.625 9.25L4.3125 5.5L0.625 1.78125C0.46875 1.625 0.46875 1.375 0.625 1.25L1.25 0.625C1.375 0.46875 1.625 0.46875 1.78125 0.625L6.34375 5.25C6.5 5.40625 6.5 5.625 6.34375 5.78125Z"
                      fill="#FB9015"
                    />
                  </svg>
                </span>
              </Link>
            </div>
            <div className="col-span-12 lg:col-span-4 text-center mb-[124px] lg:mb-0">
              <div
                className="img w-[278px] h-[279px] mb-[15px] mx-auto relative wow overlay-anim zoom-effect overflow-hidden"
                data-wow-duration="2s"
                data-wow-delay="2s"
              >
                <img
                  className="w-full h-full"
                  src={pizzon2}
                  alt=""
                />
              </div>
              <h4 className="font-plus-jakarta-sans font-semibold the-best-food-title text-white mb-[15px]">
                Chicken Sausage Pizza
              </h4>
              <p className="font-jost font-normal the-best-food-desc text-white mb-[10px]">
                Integer vitae enim vel nisi feugiat ultricies. Phasellus
                hendrerit pharetra posuere...
              </p>
              <span className="font-jost font-normal the-best-food-title text-white mb-5 block">
                $99.00
              </span>
              <Link
                className="btn border border-Bright-Orange inline-flex items-center justify-center gap-[7px] font-jost font-semibold the-best-food-desc leading-[50px] text-Bright-Orange px-[31px] rounded-[6px]"
                to="shop-details.html"
              >
                <span className="btn__ink"></span>
                <div className="btn__inner">Select Options</div>
                <span>
                  <svg
                    width="7"
                    height="11"
                    viewBox="0 0 7 11"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6.34375 5.78125L1.78125 10.4062C1.625 10.5625 1.375 10.5625 1.25 10.4062L0.625 9.78125C0.46875 9.625 0.46875 9.40625 0.625 9.25L4.3125 5.5L0.625 1.78125C0.46875 1.625 0.46875 1.375 0.625 1.25L1.25 0.625C1.375 0.46875 1.625 0.46875 1.78125 0.625L6.34375 5.25C6.5 5.40625 6.5 5.625 6.34375 5.78125Z"
                      fill="#FB9015"
                    />
                  </svg>
                </span>
              </Link>
            </div>
            <div className="col-span-12 lg:col-span-4 text-center">
              <div
                className="img w-[278px] h-[279px] mb-[15px] mx-auto relative wow overlay-anim zoom-effect overflow-hidden"
                data-wow-duration="2s"
                data-wow-delay="3s"
              >
                <img
                  className="w-full h-full"
                  src={pizzon3}
                  alt=""
                />
              </div>
              <h4 className="font-plus-jakarta-sans font-semibold the-best-food-title text-white mb-[15px]">
                Glute-Free Pizza
              </h4>
              <p className="font-jost font-normal the-best-food-desc text-white mb-[10px]">
                Integer vitae enim vel nisi feugiat ultricies. Phasellus
                hendrerit pharetra posuere...
              </p>
              <span className="font-jost font-normal the-best-food-title text-white mb-5 block">
                $73.00
              </span>
              <Link
                className="btn border border-Bright-Orange inline-flex items-center justify-center gap-[7px] font-jost font-semibold the-best-food-desc leading-[50px] text-Bright-Orange px-[31px] rounded-[6px]"
                to="shop-details.html"
              >
                <span className="btn__ink"></span>
                <div className="btn__inner">Select Options</div>
                <span>
                  <svg
                    width="7"
                    height="11"
                    viewBox="0 0 7 11"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6.34375 5.78125L1.78125 10.4062C1.625 10.5625 1.375 10.5625 1.25 10.4062L0.625 9.78125C0.46875 9.625 0.46875 9.40625 0.625 9.25L4.3125 5.5L0.625 1.78125C0.46875 1.625 0.46875 1.375 0.625 1.25L1.25 0.625C1.375 0.46875 1.625 0.46875 1.78125 0.625L6.34375 5.25C6.5 5.40625 6.5 5.625 6.34375 5.78125Z"
                      fill="#FB9015"
                    />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FreshPizzion;
