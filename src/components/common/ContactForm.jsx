import React from 'react';
import { Link } from 'react-router-dom';

const ContactForm = () => {
  return (
    <>
       <div className="contact-form bg-contact-form bg-no-repeat bg-cover bg-center min-h-[722px] max-w-[1638px] flex items-end justify-end pe-[48px]">
          <form
            className="px-5 md:px-[41px] py-5 md:py-[62px] bg-International-Orange max-w-[526px] w-full"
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
                <input
                  type="text"
                  className="font-jost font-normal text-[14px] md:text-[18px] leading-[26px] text-white block pb-2.5 pt-4 w-full bg-transparent border-b border-t-0 border-l-0 border-r-0 border-dashed border-white/55 appearance-none focus:outline-none focus:ring-0 placeholder:text-white px-0 calender"
                  id="datepicker"
                  autocomplete="off"
                  placeholder="2024-10-01"
                />
              </div>
              <div className="col-span-12">
                <select
                  id="time"
                  className="font-jost font-normal text-[14px] md:text-[18px] leading-[26px] text-white w-full border-b border-t-0 border-l-0 border-r-0 border-dashed border-white/55 bg-transparent cursor-pointer pb-2.5 pt-4 px-0 outline-0 focus:outline-0 focus:ring-0 arrows"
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
                  className="btn inline-flex items-center justify-center gap-[7px] font-jost font-medium text-[14px] md:text-[18px] leading-[26px] bg-white text-International-Orange py-[8px] md:py-[22.5px] px-[20px] md:px-[31px] mt-[26px] rounded-md"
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
                        fill="#DF3F01"
                      />
                    </svg>
                  </span>
                </Link>
              </div>
            </div>
          </form>
        </div>
    </>
  );
};

export default ContactForm;