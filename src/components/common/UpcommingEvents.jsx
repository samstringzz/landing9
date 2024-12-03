import React, { useState } from 'react';
import ModalVideo from 'react-modal-video';
import "react-modal-video/css/modal-video.css";
import upcomingEvents from "./../../assets/images/home-2/upcoming-events.png";

const UpcommingEvents = () => {
    const [isOpen, setIsOpen] = useState(false);


  return (
    <>
      <div className="upcomming-events overflow-hidden fade-in">
        <div className="grid grid-cols-12">
            <div className="col-span-12 lg:col-span-6">
                <div className="img w-full h-full relative">
                    <img className="w-full h-full min-h-[300px]" src={upcomingEvents} alt=""/>
                    <div
                        className="overlay absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 max-w-[214px] w-full max-h-[223px] md:max-h-[355px] h-full before:bg-white/20 before:w-full before:h-full before:absolute before:top-0 before:left-0 before:blur flex items-center justify-center border-[3px] border-Bright-Orange">
                        <div className="play-btn cursor-pointer" onClick={() => setIsOpen(true)}>
                            <span 
                                className="popup-video w-[65px] h-[65px] bg-white rounded-full flex items-center justify-center relative z-10">
                                <svg width="15" height="18" viewBox="0 0 15 18" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path d="M14.332 9L0.582029 17.6603L0.582029 0.339746L14.332 9Z" fill="#FB9015" />
                                </svg>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-span-12 lg:col-span-6">
                <div className="bg-texture bg-no-repeat bg-cover bg-center py-[90px] px-4 lg:pl-[55px] h-full w-full">
                    <h2 className="title font-plus-jakarta-sans font-bold text-white mb-[30px] split-collab">
                        UpComing Events
                    </h2>
                    <p className="subtitle font-normal text-base leading-[23px] text-white mb-[57px]">
                        Dolor sit amet, consectetur adipisicing elit, sed do <br/>
                        eiusmod tempor incididunt. ut labore
                    </p>
                    <div>
                        <div className="flex item-center justify-start flex-col md:flex-row gap-4 lg:gap-[30px] mb-[30px] wow bounceInUp"
                            data-wow-duration="2s" data-wow-delay=".5s">
                            <div
                                className="w-[85px] flex item-center justify-end flex-col text-center border border-Bright-Orange rounded-[3px]">
                                <span
                                    className="block font-jost font-medium text-[30px] leading-[56px] text-white">03</span>
                                <span
                                    className="block bg-Bright-Orange font-jost font-medium text-[12px] leading-[30px] text-white">MAR
                                    , 2024</span>
                            </div>
                            <div className="content max-w-[324px]">
                                <h4
                                    className="font-plus-jakarta-sans font-semibold text-[22px] leading-[27px] text-white mb-5">
                                    Grand Opening Restaurant
                                </h4>
                                <p className="font-jost font-normal text-[16px] leading-[23px] text-white">
                                    Dolor sit amet, consectetur adipisicing elit, sed do eiusmod
                                    tempor incididunt. ut labore
                                </p>
                            </div>
                        </div>
                        <div className="flex item-center justify-start flex-col md:flex-row gap-4 lg:gap-[30px] mb-[30px] wow bounceInUp"
                            data-wow-duration="2s" data-wow-delay="1s">
                            <div
                                className="w-[85px] flex item-center justify-end flex-col text-center border border-Bright-Orange rounded-[3px]">
                                <span
                                    className="block font-jost font-medium text-[30px] leading-[56px] text-white">07</span>
                                <span
                                    className="block bg-Bright-Orange font-jost font-medium text-[12px] leading-[30px] text-white">MAR
                                    , 2024</span>
                            </div>
                            <div className="content max-w-[324px]">
                                <h4
                                    className="font-plus-jakarta-sans font-semibold text-[22px] leading-[27px] text-white mb-5">
                                    Italian Handmade Pizzas.
                                </h4>
                                <p className="font-jost font-normal text-[16px] leading-[23px] text-white">
                                    Dolor sit amet, consectetur adipisicing elit, sed do eiusmod
                                    tempor incididunt. ut labore
                                </p>
                            </div>
                        </div>
                        <div className="flex item-center justify-start flex-col md:flex-row gap-4 lg:gap-[30px] wow bounceInUp"
                            data-wow-duration="2s" data-wow-delay="1.5s">
                            <div
                                className="w-[85px] flex item-center justify-end flex-col text-center border border-Bright-Orange rounded-[3px]">
                                <span
                                    className="block font-jost font-medium text-[30px] leading-[56px] text-white">13</span>
                                <span
                                    className="block bg-Bright-Orange font-jost font-medium text-[12px] leading-[30px] text-white">MAR
                                    , 2024</span>
                            </div>
                            <div className="content max-w-[324px]">
                                <h4
                                    className="font-plus-jakarta-sans font-semibold text-[22px] leading-[27px] text-white mb-5">
                                    Best Pizza Deals &amp; Offers
                                </h4>
                                <p className="font-jost font-normal text-[16px] leading-[23px] text-white">
                                    Dolor sit amet, consectetur adipisicing elit, sed do eiusmod
                                    tempor incididunt. ut labore
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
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

export default UpcommingEvents;