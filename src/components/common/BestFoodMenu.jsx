import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import bestFoodMenu1 from "./../../assets/images/home-1/best-food-menu-1.png";
import bestFoodMenu2 from "./../../assets/images/home-1/best-food-menu-2.png";

gsap.registerPlugin(ScrollTrigger);
const BestFoodMenu = () => {
  const countersRef = useRef([]);

  useEffect(() => {
    countersRef.current.forEach((counter) => {
      gsap.fromTo(
        counter,
        { innerText: 0 },
        {
          innerText: counter.getAttribute("data-count"),
          duration: 2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: counter,
            start: "top 80%", // Start when 80% of the element is in view
            toggleActions: "play none none none"
          },
          snap: { innerText: 1 },
          onUpdate: function () {
            counter.innerText = Math.ceil(counter.innerText);
          }
        }
      );
    });
  }, []);
  return (
    <>
      <div className="best-food-menu-wrapper md:bg-shape bg-no-repeat bg-customBgSize2 bg-center pb-[140px]  overflow-hidden fade-in">
        <div className="container">
          <div className="grid grid-cols-12 gap-x-4 lg:gap-x-[30px] xl:gap-x-[60px]">
            <div className="col-span-12 md:col-span-12 text-center lg:mb-[50px] xl:mb-[73px]">
              <h2 className="section-subtitle font-satisfy font-normal subtitle text-International-Orange flex items-center justify-center gap-[15px] lg:mb-[14px] xl:mb-[19px]">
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
                BEST FOOD MENU
              </h2>
              <h1 className="title font-plus-jakarta-sans font-semibold text-white skew-up">
                Choose Your Best Menus
              </h1>
            </div>
            <div className="col-span-12 md:order-2 lg:order-1 md:col-span-6 lg:col-span-3 mb-8 md:mb-0">
              <div className="img lg:max-h-[440px] xl:max-h-[469px] max-w-[375px] w-full h-full lg:pb-[35px] xl:pb-[47px] wow overlay-anim zoom-effect overflow-hidden">
                <img className="w-full h-full" src={bestFoodMenu1} alt="" />
              </div>
              <Link
                to="our-menu.html"
                className="font-plus-jakarta-sans font-medium lg:text-[18px] xl:text-[24px] leading-[30px] text-International-Orange text-center underline block"
              >
                VIEW ALL MENU
              </Link>
            </div>
            <div className="col-span-12 md:order-1 lg:order-2 md:col-span-12 lg:col-span-6">
              <div
                className="mb-6 wow bounceInUp"
                data-wow-duration="1s"
                data-wow-delay=".5s"
              >
                <h4 className="font-plus-jakarta-sans font-semibold lg:text-[20px] xl:text-[24px] leading-[30px] text-white lg:mb-[10px] xl:mb-[15px]">
                  Cachapas Queso
                </h4>
                <p className="font-plus-jakarta-sans font-normal text-base leading-[20px] text-white mb-[5px]">
                  Chilled tomato, cucumber, garlic,red pepper soup.
                </p>
                <p className="relative font-plus-jakarta-sans font-semibold lg:text-[20px] xl:text-[24px] leading-[30px] text-International-Orange text-right before:dashed-border">
                  <span className="bg-Deep-Teal relative pl-2">$120</span>
                </p>
              </div>
              <div
                className="mb-6 wow bounceInUp"
                data-wow-duration="1s"
                data-wow-delay="1s"
              >
                <h4 className="font-plus-jakarta-sans font-semibold lg:text-[20px] xl:text-[24px] leading-[30px] text-white lg:mb-[10px] xl:mb-[15px]">
                  Perica Arepa
                </h4>
                <p className="font-plus-jakarta-sans font-normal text-base leading-[20px] text-white mb-[5px]">
                  Chilled tomato, cucumber, garlic,red pepper soup.
                </p>
                <p className="relative font-plus-jakarta-sans font-semibold lg:text-[20px] xl:text-[24px] leading-[30px] text-International-Orange text-right before:dashed-border">
                  <span className="bg-Deep-Teal relative pl-2">$160</span>
                </p>
              </div>
              <div
                className="mb-6 wow bounceInUp"
                data-wow-duration="1s"
                data-wow-delay="1.5s"
              >
                <h4 className="font-plus-jakarta-sans font-semibold lg:text-[20px] xl:text-[24px] leading-[30px] text-white lg:mb-[10px] xl:mb-[15px]">
                  Schezwan Noodles
                </h4>
                <p className="font-plus-jakarta-sans font-normal text-base leading-[20px] text-white mb-[5px]">
                  Chilled tomato, cucumber, garlic,red pepper soup.
                </p>
                <p className="relative font-plus-jakarta-sans font-semibold lg:text-[20px] xl:text-[24px] leading-[30px] text-International-Orange text-right before:dashed-border">
                  <span className="bg-Deep-Teal relative pl-2">$90</span>
                </p>
              </div>
              <div
                className="mb-6 wow bounceInUp"
                data-wow-duration="1s"
                data-wow-delay="2s"
              >
                <h4 className="font-plus-jakarta-sans font-semibold lg:text-[20px] xl:text-[24px] leading-[30px] text-white lg:mb-[10px] xl:mb-[15px]">
                  Coconut Chia Bowl
                </h4>
                <p className="font-plus-jakarta-sans font-normal text-base leading-[20px] text-white mb-[5px]">
                  Chilled tomato, cucumber, garlic,red pepper soup.
                </p>
                <p className="relative font-plus-jakarta-sans font-semibold lg:text-[20px] xl:text-[24px] leading-[30px] text-International-Orange text-right before:dashed-border">
                  <span className="bg-Deep-Teal relative pl-2">$320</span>
                </p>
              </div>
              <div
                className="mb-6 wow bounceInUp"
                data-wow-duration="1s"
                data-wow-delay="2.5s"
              >
                <h4 className="font-plus-jakarta-sans font-semibold lg:text-[20px] xl:text-[24px] leading-[30px] text-white lg:mb-[10px] xl:mb-[15px]">
                  Gazpacho
                </h4>
                <p className="font-plus-jakarta-sans font-normal text-base leading-[20px] text-white mb-[5px]">
                  Chilled tomato, cucumber, garlic,red pepper soup.
                </p>
                <p className="relative font-plus-jakarta-sans font-semibold lg:text-[20px] xl:text-[24px] leading-[30px] text-International-Orange text-right before:dashed-border">
                  <span className="bg-Deep-Teal relative pl-2">$170</span>
                </p>
              </div>
            </div>
            <div className="col-span-12 md:order-2 lg:order-3 md:col-span-6 lg:col-span-3">
              <p className="font-plus-jakarta-sans font-normal lg:text-[18px] xl:text-[24px] leading-[30px] text-transparent text-stroke-1 mb-[30px]">
                Available: <br />
                07.00pm to 11.00pm
              </p>
              <div className="img w-full h-full lg:max-h-[500px] xl:max-h-[548px] wow overlay-anim zoom-effect overflow-hidden">
                <img className="w-full h-full" src={bestFoodMenu2} alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BestFoodMenu;
