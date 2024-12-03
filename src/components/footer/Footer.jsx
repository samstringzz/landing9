import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <>
      <div className="footer bg-texture bg-cover bg-center overflow-x-hidden fade-in">
        <div className="container">
          <div className="grid grid-cols-12 gap-4 border-b border-white/10">
            <div className="col-span-6 md:col-span-3">
              <h4 className="pt-10 md:pt-[100px] font-plus-jakarta-sans font-semibold text-[18px] leading-[22px] text-white mb-[35px]">
                Resources
              </h4>
              <ul className="pb-10 md:pb-[110px] flex items-start justify-start flex-col gap-7">
                <li>
                  <Link
                    className="font-jost font-normal text-base leading-10 text-white hover:text-International-Orange transition-all ease-linear duration-300"
                    to="#"
                  >
                    Potato
                  </Link>
                </li>
                <li>
                  <Link
                    className="font-jost font-normal text-base leading-10 text-white hover:text-International-Orange transition-all ease-linear duration-300"
                    to="#"
                  >
                    Organic Juice
                  </Link>
                </li>
                <li>
                  <Link
                    className="font-jost font-normal text-base leading-10 text-white hover:text-International-Orange transition-all ease-linear duration-300"
                    to="#"
                  >
                    Lemon Juice
                  </Link>
                </li>
                <li>
                  <Link
                    className="font-jost font-normal text-base leading-10 text-white hover:text-International-Orange transition-all ease-linear duration-300"
                    to="#"
                  >
                    MuTton Tikka
                  </Link>
                </li>
                <li>
                  <Link
                    className="font-jost font-normal text-base leading-10 text-white hover:text-International-Orange transition-all ease-linear duration-300"
                    to="#"
                  >
                    Seafoods
                  </Link>
                </li>
              </ul>
            </div>
            <div className="col-span-6 md:col-span-3">
              <h4 className="pt-10 md:pt-[100px] font-plus-jakarta-sans font-semibold text-[18px] leading-[22px] text-white mb-[35px]">
                Quick Link
              </h4>
              <ul className="pb-10 md:pb-[110px] flex items-start justify-start flex-col gap-7">
                <li>
                  <Link
                    className="font-jost font-normal text-base leading-10 text-white hover:text-International-Orange hover:underline transition-all ease-linear duration-300"
                    to="#"
                  >
                    Fast Delivery
                  </Link>
                </li>
                <li>
                  <Link
                    className="font-jost font-normal text-base leading-10 text-white hover:text-International-Orange hover:underline transition-all ease-linear duration-300"
                    to="#"
                  >
                    Vegan Cuisine
                  </Link>
                </li>
                <li>
                  <Link
                    className="font-jost font-normal text-base leading-10 text-white hover:text-International-Orange hover:underline transition-all ease-linear duration-300"
                    to="#"
                  >
                    Fresh Products
                  </Link>
                </li>
                <li>
                  <Link
                    className="font-jost font-normal text-base leading-10 text-white hover:text-International-Orange hover:underline transition-all ease-linear duration-300"
                    to="#"
                  >
                    Skilled Chefs
                  </Link>
                </li>
                <li>
                  <Link
                    className="font-jost font-normal text-base leading-10 text-white hover:text-International-Orange hover:underline transition-all ease-linear duration-300"
                    to="#"
                  >
                    Great Coffee
                  </Link>
                </li>
              </ul>
            </div>
            <div className="col-span-12 md:col-span-6 md:border-l border-white/10">
              <div className="md:pl-[80px] xl:pl-[124px] md:pt-[100px] pb-[110px]">
                <h1 className="font-plus-jakarta-sans font-semibold text-white footer-title">
                  We’re Now Available On <br />
                  Store Download Our Apps
                </h1>
                <p className="footer-desc font-jost font-normal text-white">
                  No credit card requirement it’s full free for all
                </p>
                <ul className="flex items-center justify-start gap-x-2 lg:gap-x-4 xl:gap-x-[25px]">
                  <li>
                    <Link
                      className="footer-store flex items-center justify-center gap-[10px] border-[2px] border-white/10 rounded-[6px] font-Work-Sans font-semibold text-white hover:bg-International-Orange transition-all ease-linear duration-300 hover:border-International-Orange"
                      to="#"
                    >
                      Play Store
                      <span>
                        <svg
                          width="14"
                          height="15"
                          viewBox="0 0 14 15"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M8.88672 7.17578L10.5273 5.53516L2.84375 1.10547L8.88672 7.17578ZM1.28516 0.75L8.28516 7.75L1.28516 14.75C0.929687 14.5859 0.683594 14.2305 0.683594 13.793L0.683594 1.73438C0.683594 1.29688 0.929688 0.941406 1.28516 0.75ZM12.9062 6.92969C13.4258 7.3125 13.4258 8.21484 12.9336 8.59766L11.293 9.52734L9.48828 7.75L11.293 6L12.9062 6.92969ZM2.84375 14.3945L8.88672 8.35156L10.5273 9.99219L2.84375 14.3945Z"
                            fill="white"
                          />
                        </svg>{" "}
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="footer-store flex items-center justify-center gap-[10px] border-[2px] border-white/10 rounded-[6px] font-Work-Sans font-semibold text-white hover:bg-International-Orange transition-all ease-linear duration-300 hover:border-International-Orange"
                      to="#"
                    >
                      Apple Store
                      <span>
                        <svg
                          width="11"
                          height="13"
                          viewBox="0 0 11 13"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M8.69531 7.10547C8.69531 7.16016 8.61328 8.77344 10.3906 9.62109C10.0625 10.6328 8.91406 12.875 7.57422 12.875C6.80859 12.875 6.37109 12.3828 5.49609 12.3828C4.59375 12.3828 4.10156 12.875 3.41797 12.875C2.10547 12.9297 0.847656 10.4688 0.492187 9.45703C0.21875 8.69141 0.109375 7.95312 0.109375 7.24219C0.109375 4.80859 1.72266 3.63281 3.25391 3.60547C3.99219 3.60547 4.92188 4.125 5.33203 4.125C5.71484 4.125 6.78125 3.49609 7.76562 3.57813C8.77734 3.66016 9.54297 4.04297 10.0625 4.78125C9.16016 5.35547 8.69531 6.09375 8.69531 7.10547ZM7.16406 2.62109C6.61719 3.25 5.96094 3.60547 5.25 3.55078C5.19531 2.8125 5.46875 2.12891 5.96094 1.58203C6.39844 1.08984 7.16406 0.679688 7.82031 0.625C7.82031 0.925781 7.90234 1.74609 7.16406 2.62109Z"
                            fill="white"
                          />
                        </svg>
                      </span>
                    </Link>
                  </li>
                </ul>
              </div>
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
