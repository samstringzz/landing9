import React, { useState } from "react";
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import ModalVideo from "react-modal-video";
import "react-modal-video/css/modal-video.css";
import { Link } from "react-router-dom";

const ContactForm2 = () => {
  const [startDate, setStartDate] = useState(new Date());
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <div className="contact-form bg-contact-form2 bg-no-repeat bg-customBgSize3 bg-center fade-in  overflow-hidden">
        <div className="grid md:grid-cols-2 gap-4 grid-flow-col px-4 md:px-10 xl:pl-[320px] xl:pr-[271px]">
          <div className="row-start-1">
            <div className="px-5 lg:px-[41px] py-2 md:py-8 lg:py-[62px] bg-Beer max-w-[150px] lg:max-w-[214px] min-h-[150px] md:min-h-[250px] lg:min-h-[355px] w-full border-[2px] rounded-t-[120px] text-center">
              <div className="play-btn flex items-center justify-center">
                <span
                  onClick={() => setIsOpen(true)}
                  className="cursor-pointer popup-video relative mt-4 lg:mt-0 w-[30px] lg:w-[65px] h-[30px] lg:h-[65px] bg-white rounded-full flex items-center justify-center z-10"
                  data-abc="true"
                >
                  <svg
                    width="15"
                    height="18"
                    viewBox="0 0 15 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M14.332 9L0.582029 17.6603L0.582029 0.339746L14.332 9Z"
                      fill="#FB9015"
                    ></path>
                  </svg>
                </span>
              </div>
            </div>
          </div>
          <div className="row-end-1">
            <form
              className="px-5 md:px-[41px] py-5 md:py-[62px] bg-Beer max-w-[526px] w-full"
              action="#"
            >
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-12">
                  <div className="relative">
                    <input
                      type="text"
                      id="name"
                      className="block pb-2.5 pt-4 w-full bg-transparent border-b border-t-0 border-l-0 border-r-0 border-dashed border-white/55 appearance-none focus:outline-none focus:ring-0 peer"
                      placeholder=" "
                    />
                    <label
                      htmlFor="name"
                      className="font-jost font-normal text-[14px] md:text-[18px] leading-[26px] text-white absolute duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1"
                    >
                      Name
                    </label>
                  </div>
                </div>
                <div className="col-span-12">
                  <div className="relative">
                    <input
                      type="text"
                      id="phone"
                      className="block pb-2.5 pt-4 w-full bg-transparent border-b border-t-0 border-l-0 border-r-0 border-dashed border-white/55 appearance-none focus:outline-none focus:ring-0 peer"
                      placeholder=" "
                    />
                    <label
                      htmlFor="phone"
                      className="font-jost font-normal text-[14px] md:text-[18px] leading-[26px] text-white absolute duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1"
                    >
                      Phone
                    </label>
                  </div>
                </div>
                <div className="col-span-12">
                  <select
                    id="countries"
                    className="font-jost font-normal text-[14px] md:text-[18px] leading-[26px] text-white w-full border-b border-t-0 border-l-0 border-r-0 border-dashed border-white/55 bg-transparent cursor-pointer pb-2.5 pt-4 px-0 outline-0 focus:outline-0 focus:ring-0 appearance-none arrows"
                  >
                    <option className="bg-Deep-Teal" selected>
                      1 Person
                    </option>
                    <option className="bg-Deep-Teal">2 Person</option>
                    <option className="bg-Deep-Teal">3 Person</option>
                    <option className="bg-Deep-Teal">4 Person</option>
                  </select>
                </div>
                <div className="col-span-12">
                  <DatePicker selected={startDate} onChange={(date) => setStartDate(date)} className="font-jost font-normal text-[14px] md:text-[18px] leading-[26px] text-white block pb-2.5 pt-4 w-full border-b border-t-0 border-l-0 border-r-0 border-dashed border-white/55 appearance-none focus:outline-none focus:ring-0 placeholder:text-white px-0 calender"/>
                </div>
                <div className="col-span-12">
                  <select
                    id="time"
                    className="font-jost font-normal text-[14px] md:text-[18px] leading-[26px] text-white w-full border-b border-t-0 border-l-0 border-r-0 border-dashed border-white/55 bg-transparent cursor-pointer pb-2.5 pt-4 px-0 outline-0 focus:outline-0 focus:ring-0 appearance-none arrows"
                  >
                    <option className="bg-Deep-Teal" selected>
                      06:00 PM
                    </option>
                    <option className="bg-Deep-Teal">07:00 PM</option>
                    <option className="bg-Deep-Teal">08:00 PM</option>
                    <option className="bg-Deep-Teal">09:00 PM</option>
                  </select>
                </div>
                <div className="col-span-12">
                  <Link
                    to="#"
                    aria-label="Submit"
                    className="z-0 btn inline-flex items-center justify-center gap-[7px] font-jost font-medium text-[14px] md:text-[18px] leading-[26px] bg-white text-International-Orange py-[8px] md:py-[22.5px] px-[20px] md:px-[31px] mt-[26px] rounded-md"
                  >
                    <span className="btn__ink"></span>
                    <div className="btn__inner">Book A Table</div>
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
                          fill="#DD5903"
                        />
                      </svg>
                    </span>
                  </Link>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* ModalVideo Component */}
      <ModalVideo
        channel="youtube"
        isOpen={isOpen}
        videoId="pGbIOC83-So" // YouTube video ID
        onClose={() => setIsOpen(false)}
      />
    </>
  );
};

export default ContactForm2;
