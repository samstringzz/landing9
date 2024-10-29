import React, { useState } from "react";
import faq1 from "./../../assets/images/home-2/faq-1.png";
import faq2 from "./../../assets/images/home-2/faq-2.png";

const Faq = () => {
  const [selected, setSelected] = useState(0);

  // Function to handle accordion toggle
  const toggleAccordion = (index) => {
    setSelected(selected === index ? 0 : index);
  };
  
  return (
    <>
      <div className="faq fade-in overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-12 lg:gap-x-[54px]">
            <div className="col-span-12 lg:col-span-6">
              <h2 className="subtitle font-Roboto font-normal text-Bright-Orange mb-[5px]">
                Some faq
              </h2>
              <h1 className="title font-plus-jakarta-sans font-semibold text-white mb-[60px] skew-up">
                Frequently Asked Questions
              </h1>
              {/* <!-- accordion --> */}
              <div className="">
                <div className="">
                  <div x-data="{selected:1}">
                    {/* <!-- Column 1 --> */}
                    <div className="max-w-full mx-auto">
                      <ul className="">
                        {[...Array(4)].map((item, index) => (
                          <li
                            key={index}
                            className={`relative border border-white/60 bg-black/5 rounded-[30px] mb-[30px] overflow-hidden wow bounceInUp ${
                              selected === index ? "border-t-0" : ""
                            }`}
                            data-wow-duration="2s"
                            data-wow-delay={`${index * 0.5}s`}
                          >
                            <button
                              type="button"
                              className="w-full text-left"
                              onClick={() => toggleAccordion(index)}
                            >
                              <div
                                className={`flex items-center justify-between px-5 md:px-[30px] py-[15px] font-Roboto font-medium text-sm md:text-[20px] leading-[32px] text-white ${
                                  selected === index ? "bg-Bright-Orange" : ""
                                }`}
                              >
                                <span>
                                  What kind of recipes can I find on your
                                  website?
                                </span>
                                <svg
                                  className={`w-5 h-5 text-white transition-transform ${
                                    selected === index
                                      ? "transform rotate-180"
                                      : ""
                                  }`}
                                  fill="none"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="2"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                >
                                  <path d="M19 9l-7 7-7-7"></path>
                                </svg>
                              </div>
                            </button>
                            <div
                              className={`relative overflow-hidden ${selected === index ? "max-h-full" : "max-h-0"}`}
                            >
                              <div className="py-2 md:py-5 px-5 md:px-[30px] font-jost font-normal text-sm md:text-[16px] leading-[25px] text-white">
                                <p>
                                  It is a long established fact that a reader
                                  will be distracted by the readable content of
                                  a page when looking at its layout. Many
                                  desktop publishing packages and web page
                                  editors now use Lorem Ipsum as their default.
                                </p>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-6">
              <div className="flex items-end gap-[30px] relative">
                <div
                  className="img max-h-[300px] md:max-h-[400px] md:max-w-[100% - 1rem] lg:max-w-xl lg:max-h-[659px] w-full h-full overflow-hidden rounded-[5px] wow bounceInDown"
                  data-wow-duration="2s"
                  data-wow-delay=".5s"
                >
                  <img
                    className="w-full h-full"
                    src={faq1}
                    alt=""
                  />
                </div>
                <div
                  className="vertical-border w-[19px] h-[300px] bg-Bright-Orange wow bounceInRight"
                  data-wow-duration="2s"
                  data-wow-delay="1s"
                ></div>
                <div
                  className="img max-w-[200px] lg:max-w-[295px] max-h-[300px] lg:max-h-[400px] w-full h-full overflow-hidden rounded-[20px] bg-white absolute top-[8rem] right-[-0.5rem] lg:right-[-3rem] wow bounceInLeft"
                  data-wow-duration="2s"
                  data-wow-delay="1.5s"
                >
                  <img
                    className="w-full h-full p-1 md:p-[10px] rounded-[20px]"
                    src={faq2}
                    alt=""
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Faq;
