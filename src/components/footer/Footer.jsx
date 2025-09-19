import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <>
      <div className="footer bg-texture bg-cover bg-center overflow-x-hidden fade-in">
        <div className="container">
          <div className="grid grid-cols-12 gap-4 border-b border-white/10">
            <div className="col-span-12">
             


            </div>
          </div>
          {/* <!-- tiny footer --> */}
          <div className="grid grid-cols-12 gap-4 items-center py-[27px]">
            <div className="col-span-12 md:col-span-6">
              <div className="logo max-w-[215px] min-w-[215px] w-full mx-auto lg:ml-0">
                <img
                  className="h-8 mx-auto lg:ml-0"
                  src="/src/assets/images/logo.png"
                  alt=""
                />
              </div>
            </div>
            <div className="col-span-12 md:col-span-6 text-right">
              <p className="font-jost font-normal lg:text-[14px] xl:text-[18px] leading-[26px] text-white text-center lg:text-right">
                &copy;
                <span id="year"></span>
                <Link to="https://themeforest.net/user/website_stock">
                  website_stock
                </Link>
                . All Rights Reserved.
              </p>
            </div>
          </div>
          {/* <!-- tiny footer --> */}
        </div>
      </div>
    </>
  );
};

export default Footer;
