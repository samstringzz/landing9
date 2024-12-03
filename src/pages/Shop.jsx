import React from "react";
import { Link } from "react-router-dom";
import bestFood5 from "./../assets/images/About-Us/best-food-5.png";
import bestFood6 from "./../assets/images/About-Us/best-food-6.png";
import bestFood7 from "./../assets/images/About-Us/best-food-7.png";
import bestFood8 from "./../assets/images/About-Us/best-food-8.png";
import bestFood1 from "./../assets/images/home-1/best-food-1.png";
import bestFood2 from "./../assets/images/home-1/best-food-2.png";
import bestFood3 from "./../assets/images/home-1/best-food-3.png";
import bestFood4 from "./../assets/images/home-1/best-food-4.png";
import shape from "./../assets/images/shape.png";

const Shop = () => {
  return (
    <>
      {/* <!-- the-best-food --> */}
      <div className="the-best-food py-[70px] md:pt-[135px] md:pb-[139px] relative fade-in overflow-hidden">
        <div className="img-2 absolute -bottom-[16rem] left-0 -z-10">
          <img src={shape} alt="" />
        </div>
        <div className="container">
          <div className="grid grid-cols-12">
            <div className="col-span-12 md:col-span-12 text-center">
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
                The Best Food
              </h2>
              <h1 className="skew-up title font-plus-jakarta-sans font-semibold text-white mb-[166px]">
                At The Best Price
              </h1>
            </div>
            <div className="col-span-12 md:col-span-1"></div>
            <div className="col-span-12 md:col-span-10">
              <div className="grid grid-cols-12 md:gap-x-4 xl:gap-x-[30px]">
                <div
                  className="col-span-12 md:col-span-6 lg:col-span-3 mb-[124px] wow bounceInUp"
                  data-wow-duration="1s"
                  data-wow-delay=".2s"
                >
                  <div className="bg-Dark-Cyan-Green text-center flex items-center justify-center flex-col px-5 pb-[51px] rounded-tl-[4rem] rounded-br-[4rem]">
                    <div className="img-and-price relative the-best-food-img">
                      <div
                        className="img w-full h-full wow bounceInUp"
                        data-wow-duration="1s"
                        data-wow-delay=".5s"
                      >
                        <img
                          className="w-full h-full"
                          src={bestFood1}
                          alt=""
                        />
                      </div>
                      <div
                        className="price absolute top-[3rem] -right-[1.2em] the-best-food-price rounded-full bg-International-Orange flex items-center justify-center font-inter font-bold text-white wow bounceInUp"
                        data-wow-duration="1s"
                        data-wow-delay=".8s"
                      >
                        $12
                      </div>
                    </div>
                    <div className="content">
                      <Link
                        to="/shop-details"
                        className="block the-best-food-title font-plus-jakarta-sans font-bold text-white"
                      >
                        Lumpia with Suace
                      </Link>
                      <p className="the-best-food-desc font-jost font-normal text-white">
                        Lorem ipsum dolor sit , consectetur adipiscing elit, sed
                        do eiusmod tempor{" "}
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="col-span-12 md:col-span-6 lg:col-span-3 mb-[124px] lg:mb-[9px] wow bounceInUp"
                  data-wow-duration="1s"
                  data-wow-delay=".5s"
                >
                  <div className="bg-Dark-Cyan-Green text-center flex items-center justify-center flex-col px-5 pb-[51px] rounded-tl-[4rem]  rounded-br-[4rem]">
                    <div className="img-and-price relative the-best-food-img">
                      <div
                        className="img w-full h-full wow bounceInUp"
                        data-wow-duration="1s"
                        data-wow-delay=".8s"
                      >
                        <img
                          className="w-full h-full"
                          src={bestFood2}
                          alt=""
                        />
                      </div>
                      <div
                        className="price absolute top-[3rem] -right-[1.2em] the-best-food-price rounded-full bg-International-Orange flex items-center justify-center font-inter font-bold text-white wow bounceInUp"
                        data-wow-duration="1s"
                        data-wow-delay="1s"
                      >
                        $12
                      </div>
                    </div>
                    <div className="content">
                      <Link
                        to="/shop-details"
                        className="block the-best-food-title font-plus-jakarta-sans font-bold text-white"
                      >
                        Fish and Veggie
                      </Link>
                      <p className="the-best-food-desc font-jost font-normal text-white">
                        Lorem ipsum dolor sit , consectetur adipiscing elit, sed
                        do eiusmod tempor{" "}
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="col-span-12 md:col-span-6 lg:col-span-3 mb-[124px] lg:mb-[9px] wow bounceInUp"
                  data-wow-duration="1s"
                  data-wow-delay=".8s"
                >
                  <div className="bg-Dark-Cyan-Green text-center flex items-center justify-center flex-col px-5 pb-[51px] rounded-tl-[4rem]  rounded-br-[4rem]">
                    <div className="img-and-price relative the-best-food-img">
                      <div
                        className="img w-full h-full wow bounceInUp"
                        data-wow-duration="1s"
                        data-wow-delay="1s"
                      >
                        <img
                          className="w-full h-full"
                          src={bestFood3}
                          alt=""
                        />
                      </div>
                      <div
                        className="price absolute top-[3rem] -right-[1.2em] the-best-food-price rounded-full bg-International-Orange flex items-center justify-center font-inter font-bold text-white wow bounceInUp"
                        data-wow-duration="1s"
                        data-wow-delay="1.2s"
                      >
                        $12
                      </div>
                    </div>
                    <div className="content">
                      <Link
                        to="/shop-details"
                        className="block the-best-food-title font-plus-jakarta-sans font-bold text-white mb-[21px]"
                      >
                        Tofu Chili
                      </Link>
                      <p className="the-best-food-desc font-jost font-normal text-white">
                        Lorem ipsum dolor sit , consectetur adipiscing elit, sed
                        do eiusmod tempor{" "}
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="col-span-12 md:col-span-6 lg:col-span-3 md:mb-[124px] lg:mb-[9px] wow bounceInUp"
                  data-wow-duration="1s"
                  data-wow-delay="1s"
                >
                  <div className="bg-Dark-Cyan-Green text-center flex items-center justify-center flex-col px-5 pb-[51px] rounded-tl-[4rem]  rounded-br-[4rem]">
                    <div className="img-and-price relative the-best-food-img">
                      <div
                        className="img w-full h-full wow bounceInUp"
                        data-wow-duration="1s"
                        data-wow-delay="1.2s"
                      >
                        <img
                          className="w-full h-full"
                          src={bestFood4}
                          alt=""
                        />
                      </div>
                      <div
                        className="price absolute top-[3rem] -right-[1.2em] the-best-food-price rounded-full bg-International-Orange flex items-center justify-center font-inter font-bold text-white wow bounceInUp"
                        data-wow-duration="1s"
                        data-wow-delay="1.5s"
                      >
                        $12
                      </div>
                    </div>
                    <div className="content">
                      <Link
                        to="/shop-details"
                        className="block the-best-food-title font-plus-jakarta-sans font-bold text-white"
                      >
                        Egg and Cocumber
                      </Link>
                      <p className="the-best-food-desc font-jost font-normal text-white">
                        Lorem ipsum dolor sit , consectetur adipiscing elit, sed
                        do eiusmod tempor{" "}
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="col-span-12 md:col-span-6 lg:col-span-3 mb-[124px] lg:mb-[9px] wow bounceInUp"
                  data-wow-duration="1s"
                  data-wow-delay="1.2s"
                >
                  <div className="bg-Dark-Cyan-Green text-center flex items-center justify-center flex-col px-5 pb-[51px] rounded-tl-[4rem] rounded-br-[4rem]">
                    <div className="img-and-price relative the-best-food-img">
                      <div
                        className="img w-full h-full wow bounceInUp"
                        data-wow-duration="1s"
                        data-wow-delay="1.5s"
                      >
                        <img
                          className="w-full h-full"
                          src={bestFood5}
                          alt=""
                        />
                      </div>
                      <div
                        className="price absolute top-[3rem] -right-[1.2em] the-best-food-price rounded-full bg-International-Orange flex items-center justify-center font-inter font-bold text-white wow bounceInUp"
                        data-wow-duration="1s"
                        data-wow-delay="1.8s"
                      >
                        $12
                      </div>
                    </div>
                    <div className="content">
                      <Link
                        to="/shop-details"
                        className="block the-best-food-title font-plus-jakarta-sans font-bold text-white"
                      >
                        Lumpia with Suace
                      </Link>
                      <p className="the-best-food-desc font-jost font-normal text-white">
                        Lorem ipsum dolor sit , consectetur adipiscing elit, sed
                        do eiusmod tempor{" "}
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="col-span-12 md:col-span-6 lg:col-span-3 mb-[124px] lg:mb-[9px] wow bounceInUp"
                  data-wow-duration="1s"
                  data-wow-delay="1.5s"
                >
                  <div className="bg-Dark-Cyan-Green text-center flex items-center justify-center flex-col px-5 pb-[51px] rounded-tl-[4rem]  rounded-br-[4rem]">
                    <div className="img-and-price relative the-best-food-img">
                      <div
                        className="img w-full h-full wow bounceInUp"
                        data-wow-duration="1s"
                        data-wow-delay="1.8s"
                      >
                        <img
                          className="w-full h-full"
                          src={bestFood6}
                          alt=""
                        />
                      </div>
                      <div
                        className="price absolute top-[3rem] -right-[1.2em] the-best-food-price rounded-full bg-International-Orange flex items-center justify-center font-inter font-bold text-white wow bounceInUp"
                        data-wow-duration="1s"
                        data-wow-delay="2s"
                      >
                        $12
                      </div>
                    </div>
                    <div className="content">
                      <Link
                        to="/shop-details"
                        className="block the-best-food-title font-plus-jakarta-sans font-bold text-white"
                      >
                        Fish and Veggie
                      </Link>
                      <p className="the-best-food-desc font-jost font-normal text-white">
                        Lorem ipsum dolor sit , consectetur adipiscing elit, sed
                        do eiusmod tempor{" "}
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="col-span-12 md:col-span-6 lg:col-span-3 mb-[124px] lg:mb-[9px] wow bounceInUp"
                  data-wow-duration="1s"
                  data-wow-delay="1.8s"
                >
                  <div className="bg-Dark-Cyan-Green text-center flex items-center justify-center flex-col px-5 pb-[51px] rounded-tl-[4rem]  rounded-br-[4rem]">
                    <div className="img-and-price relative the-best-food-img">
                      <div
                        className="img w-full h-full wow bounceInUp"
                        data-wow-duration="1s"
                        data-wow-delay="2s"
                      >
                        <img
                          className="w-full h-full"
                          src={bestFood7}
                          alt=""
                        />
                      </div>
                      <div
                        className="price absolute top-[3rem] -right-[1.2em] the-best-food-price rounded-full bg-International-Orange flex items-center justify-center font-inter font-bold text-white wow bounceInUp"
                        data-wow-duration="1s"
                        data-wow-delay="2.2s"
                      >
                        $12
                      </div>
                    </div>
                    <div className="content">
                      <Link
                        to="/shop-details"
                        className="block the-best-food-title font-plus-jakarta-sans font-bold text-white mb-[21px]"
                      >
                        Tofu Chili
                      </Link>
                      <p className="the-best-food-desc font-jost font-normal text-white">
                        Lorem ipsum dolor sit , consectetur adipiscing elit, sed
                        do eiusmod tempor{" "}
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  className="col-span-12 md:col-span-6 lg:col-span-3 md:mb-[124px] lg:mb-[9px] wow bounceInUp"
                  data-wow-duration="1s"
                  data-wow-delay="2s"
                >
                  <div className="bg-Dark-Cyan-Green text-center flex items-center justify-center flex-col px-5 pb-[51px] rounded-tl-[4rem]  rounded-br-[4rem]">
                    <div className="img-and-price relative the-best-food-img">
                      <div
                        className="img w-full h-full wow bounceInUp"
                        data-wow-duration="1s"
                        data-wow-delay="2.2s"
                      >
                        <img
                          className="w-full h-full"
                          src={bestFood8}
                          alt=""
                        />
                      </div>
                      <div
                        className="price absolute top-[3rem] -right-[1.2em] the-best-food-price rounded-full bg-International-Orange flex items-center justify-center font-inter font-bold text-white wow bounceInUp"
                        data-wow-duration="1s"
                        data-wow-delay="2.5s"
                      >
                        $12
                      </div>
                    </div>
                    <div className="content">
                      <Link
                        to="/shop-details"
                        className="block the-best-food-title font-plus-jakarta-sans font-bold text-white"
                      >
                        Egg and Cocumber
                      </Link>
                      <p className="the-best-food-desc font-jost font-normal text-white">
                        Lorem ipsum dolor sit , consectetur adipiscing elit, sed
                        do eiusmod tempor{" "}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- the-best-food --> */}
    </>
  );
};

export default Shop;
