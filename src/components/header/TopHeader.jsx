import React, { useState } from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

const TopHeader = () => {
  const location = useLocation();
  const page = location.pathname;
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [selectedLanguage, setSelectedLanguage] = useState({
    name: "English",
    iconClass: "flag-icon-us"
  });
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);
  const [isCountryDropdownOpen, setIsCountryDropdownOpen] = useState(false);

  const languages = [
    { name: "English", iconClass: "flag-icon-us" },
    { name: "French", iconClass: "flag-icon-fr" },
    { name: "Spanish", iconClass: "flag-icon-es" },
    { name: "Arabic", iconClass: "flag-icon-sa" }
  ];

  // Handle toggling the currency dropdown
  const toggleCurrencyDropdown = () => {
    setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen);
    setIsCountryDropdownOpen(false); // Close country dropdown when currency dropdown is opened
  };

  // Handle toggling the country dropdown
  const toggleCountryDropdown = () => {
    setIsCountryDropdownOpen(!isCountryDropdownOpen);
    setIsCurrencyDropdownOpen(false); // Close currency dropdown when country dropdown is opened
  };

  // Handle currency selection
  const handleCurrencySelect = (currency) => {
    setSelectedCurrency(currency);
    setIsCurrencyDropdownOpen(false);
  };

  // Handle language selection
  const handleLanguageSelect = (language) => {
    setSelectedLanguage(language);
    setIsCountryDropdownOpen(false);
  };

  return (
    <>
      <header className="header-wrapper">
        <div className="top-header relative z-50 pb-2 md:pb-0">
          <div className="container">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-12 md:col-span-6">
                <div className="flex items-center justify-center md:justify-start">
                  <ul className={`flex items-center justify-center ${page === "/home-3" ? 'bg-Beer' : 'bg-International-Orange'} px-[15px] md:px-[31px] py-[6px] md:py-[12px] gap-6 text-white h-full`}>
                    <li className="">
                      <Link to="#">
                        <FaFacebookF />
                      </Link>
                    </li>
                    <li className="">
                      <Link to="#">
                        <FaTwitter />
                      </Link>
                    </li>
                    <li className="">
                      <Link to="#">
                        <FaInstagram />
                      </Link>
                    </li>
                    <li className="">
                      <Link to="#">
                        <FaYoutube />
                      </Link>
                    </li>
                  </ul>
                  <div className="flex items-center gap-x-0 lg:gap-x-[18px] xl:gap-x-[25px]">
                    {/* <!-- currency --> */}
                    <div className="relative country">
                      <span
                        className="flex items-center justify-start text-white gap-[3px] font-jost font-normal text-[12px] md:text-[12px] lg:text-[15px] leading-[24px]"
                        onClick={toggleCurrencyDropdown}
                      >
                        <span
                          id="currency"
                          className="px-[10px] cursor-pointer block text-white"
                        >
                          {selectedCurrency}
                        </span>
                        <i
                          className={`fas fa-chevron-down ${
                            isCurrencyDropdownOpen ? "rotate-180" : ""
                          }`}
                        ></i>
                      </span>

                      {isCurrencyDropdownOpen && (
                        <div
                          id="currency-drop"
                          className="dropdown absolute border max-h-[150px] overflow-y-auto bg-gray-800"
                        >
                          <ul className="list-none p-0 m-0 text-white">
                            <li
                              className="p-[10px] cursor-pointer bg-Deep-Teal hover:text-Deep-Teal hover:bg-white transition-all ease-linear duration-300"
                              onClick={() => handleCurrencySelect("USD")}
                            >
                              USD
                            </li>
                            <li
                              className="p-[10px] cursor-pointer bg-Deep-Teal hover:text-Deep-Teal hover:bg-white transition-all ease-linear duration-300"
                              onClick={() => handleCurrencySelect("BDT")}
                            >
                              BDT
                            </li>
                          </ul>
                        </div>
                      )}
                    </div>
                    {/* <!-- country dropdown --> */}
                    <div className="relative country">
                      <span
                        className="px-[10px] cursor-pointer w-[120px] text-white flex items-center justify-center gap-[5px] font-jost font-normal text-[12px] md:text-[12px] lg:text-[15px] leading-[24px]"
                        onClick={toggleCountryDropdown}
                      >
                        <span
                          id="country"
                          className="p-[10px] cursor-pointer flex items-center justify-center gap-[5px]"
                        >
                          <i
                            className={`flag-icon ${selectedLanguage.iconClass} me-[5px] lg:w-[20px] xl:w-[30px] lg:h-[20px] xl:h-[30px]`}
                          ></i>
                          <span className="inline-block">
                            {selectedLanguage.name}
                          </span>
                        </span>
                        <i
                          className={`fas fa-chevron-down ${
                            isCountryDropdownOpen ? "rotate-180" : ""
                          }`}
                        ></i>
                      </span>

                      {isCountryDropdownOpen && (
                        <div
                          id="country-drop"
                          className="dropdown absolute bg-white border max-h-[150px] overflow-y-auto"
                        >
                          <ul className="list-none p-0 m-0">
                            {languages.map((language) => (
                              <li
                                key={language.name}
                                className="p-[10px] cursor-pointer hover:bg-black hover:text-white flex items-center justify-between gap-[5px]"
                                onClick={() => handleLanguageSelect(language)}
                              >
                                <i
                                  className={`flag-icon ${language.iconClass} me-[5px] lg:w-[20px] xl:w-[30px] lg:h-[20px] xl:h-[30px]`}
                                ></i>
                                <span className="inline-block">
                                  {language.name}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-span-12 md:col-span-6">
                <div className="flex items-center justify-center flex-wrap md:justify-end h-full gap-y-2 gap-x-2 md:gap-x-4 lg:gap-x-4 xl:gap-x-[35px] text-white">
                  <p className="text-right font-jost font-normal md:text-[12px] lg:text-[12px] xl:text-[15px] leading-[24px] inline-flex items-center justify-start gap-[7px]">
                    <span>
                      <svg
                        width="13"
                        height="18"
                        viewBox="0 0 13 18"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M6.45294 0C4.74221 0.00228587 3.1022 0.687839 1.89253 1.90633C0.682859 3.12482 0.00226932 4.77679 0 6.5C0 11.1665 6.01199 17.011 6.26741 17.2575C6.3171 17.3061 6.38365 17.3334 6.45294 17.3334C6.52222 17.3334 6.58877 17.3061 6.63846 17.2575C6.89389 17.011 12.9059 11.1665 12.9059 6.5C12.9036 4.77679 12.223 3.12482 11.0133 1.90633C9.80368 0.687839 8.16366 0.00228587 6.45294 0ZM6.45294 9.47917C5.86798 9.47917 5.29616 9.30444 4.80978 8.97709C4.32341 8.64973 3.94433 8.18445 3.72047 7.64008C3.49662 7.09571 3.43805 6.4967 3.55217 5.91879C3.66629 5.34089 3.94797 4.81006 4.3616 4.39341C4.77523 3.97677 5.30222 3.69303 5.87594 3.57808C6.44966 3.46313 7.04433 3.52212 7.58476 3.74761C8.12519 3.9731 8.5871 4.35494 8.91209 4.84486C9.23707 5.33479 9.41053 5.91078 9.41053 6.5C9.41006 7.28998 9.09831 8.04747 8.54375 8.60607C7.9892 9.16467 7.2372 9.47869 6.45294 9.47917Z"
                          fill="#DF3F01"
                        />
                      </svg>
                    </span>
                    734 H, Bryan Burlington, NC 27215
                  </p>
                  <Link
                    to="#"
                    className="text-right font-jost font-normal md:text-[12px] lg:text-[12px] xl:text-[15px] leading-[24px] inline-flex items-center justify-start gap-[7px]"
                  >
                    <span>
                      <svg
                        width="16"
                        height="18"
                        viewBox="0 0 16 18"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M11.5745 8.42188C12.4167 7.52625 12.9374 6.32438 12.9374 5C12.9374 2.24313 10.6966 0 7.94264 0C5.18863 0 2.94784 2.24313 2.94784 5C2.94784 6.32438 3.46855 7.52625 4.31079 8.42188C1.81464 9.81625 0.450439 12.77 0.450439 16.875C0.450439 17.2206 0.730148 17.5 1.07479 17.5H14.8105C15.1557 17.5 15.4348 17.2206 15.4348 16.875C15.4348 12.7694 14.0706 9.81625 11.5745 8.42188ZM7.94264 1.25C10.0086 1.25 11.6887 2.93187 11.6887 5C11.6887 7.06812 10.0086 8.75 7.94264 8.75C5.87666 8.75 4.19654 7.06812 4.19654 5C4.19654 2.93187 5.87666 1.25 7.94264 1.25ZM1.71038 16.25C1.8084 13.6038 2.57697 10.5044 5.38343 9.28563C6.13265 9.73625 7.00674 10 7.94264 10C8.87854 10 9.75263 9.73625 10.5018 9.28563C13.3077 10.5037 14.0769 13.6038 14.1743 16.25H1.71038Z"
                          fill="#DF3F01"
                        />
                      </svg>{" "}
                    </span>
                    Login or Register
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default TopHeader;
