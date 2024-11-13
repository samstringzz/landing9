import React from "react";
import { Link } from "react-router-dom";
import discount from "./../../assets/images/home-3/discount.png";

const BestBurger = () => {
  return (
    <>
      <div className="the-best-burger bg-best-burger-place bg-cover bg-center py-[70px] lg:pt-[125px] lg:pb-[99px] relative fade-in overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 md:col-span-6">
              <div className="img">
                <img src={discount} alt="" />
              </div>
            </div>
            <div className="col-span-12 md:col-span-6">
              <h2 className="split-collab font-plus-jakarta-sans font-semibold text-[25px] md:text-[50px] leading-[30px] md:leading-[63px] text-white mb-[14px]">
                The Best Burger Place
              </h2>
              <h6 className="font-plus-jakarta-sans font-semibold text-[22px] md:text-[30px] leading-[37px] text-white mb-4">
                In Marlin City.
              </h6>
              <p className="font-plus-jakarta-sans font-normal text-[16px] leading-[24px] text-white mb-11">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam
                hendrerit felis sit amet turpis vehicula convallis. Ut ac tellus
                velit. Nulla mollis sollicitudin lacus id ornare. Phasellus
                laoreet nulla et nulla sagittis, sit amet cursus urna mollis.
              </p>
              <Link
                to="shop-pages.html"
                className="btn inline-flex items-center justify-center gap-[7px] bg-Beer px-[46px] rounded-md font-jost font-semibold text-[18px] leading-[58px] text-white"
                data-abc="true"
              >
                <span className="btn__ink"></span>
                <div className="btn__inner"> Order Now</div>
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
                    ></path>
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

export default BestBurger;
