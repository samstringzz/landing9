import React from "react";
import { Link, useLocation } from "react-router-dom";

const SubPageBanner = ({ heroBg }) => {
  const location = useLocation();
  const page = location.pathname;
  const pageName = page.split("/")[1].split("-").join(" ");
  const pageLink = page.split("/")[1];

  return (
    <>
      <div className="banner relative">
        <div className="banner-slider-item bg-black/50 relative z-[1]">
          <div className="container py-[70px] md:py-[171px]">
            <h1 className="font-plus-jakarta-sans font-bold text-lg md:text-[30px] lg:text-[48px] leading-[60px] text-white split-collab capitalize">
              {pageName}
            </h1>
          </div>
          <div className="breadcum absolute bottom-0 right-0 z-10 w-[300px] lg:w-[453px] bg-International-Orange flex items-center justify-start py-[14px] px-[31px] gap-1 font-plus-jakarta-sans font-medium text-base md:text-[18px] leading-[28px] text-white rounded-tl-[5px] capitalize">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>{pageLink}</span>
          </div>
        </div>
        <img
          className="w-full h-full absolute top-0 left-0"
          src={heroBg}
          alt="hero-bg"
        />
      </div>
    </>
  );
};

export default SubPageBanner;
