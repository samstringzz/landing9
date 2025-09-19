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
                        {/* Event Card 1 */}
                        <div className="bg-white rounded-lg p-6 mb-6 shadow-lg">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M23 19C23 19.5304 22.7893 20.0391 22.4142 20.4142C22.0391 20.7893 21.5304 21 21 21H3C2.46957 21 1.96086 20.7893 1.58579 20.4142C1.21071 20.0391 1 19.5304 1 19V8C1 7.46957 1.21071 6.96086 1.58579 6.58579C1.96086 6.21071 2.46957 6 3 6H7L9 4H15L17 6H21C21.5304 6 22.0391 6.21071 22.4142 6.58579C22.7893 6.96086 23 7.46957 23 8V19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                            <path d="M12 17C14.2091 17 16 15.2091 16 13C16 10.7909 14.2091 9 12 9C9.79086 9 8 10.7909 8 13C8 15.2091 9.79086 17 12 17Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    </div>
                                    <span className="font-plus-jakarta-sans font-semibold text-gray-700">Weddings</span>
                                </div>
                                <span className="font-plus-jakarta-sans font-semibold text-gray-700">Kano</span>
                            </div>
                            <h3 className="font-plus-jakarta-sans font-bold text-black text-2xl mb-2">Ashraf & Sultana</h3>
                            <p className="font-jost text-gray-600 mb-2">Kano, Nigeria</p>
                            <p className="font-jost text-gray-600 mb-4">8/8/2024 • 4:00:00 PM</p>
                            <p className="font-jost text-gray-500 mb-4">No description available</p>
                            <div className="flex items-center justify-between">
                                <span className="font-jost text-gray-600">invitation</span>
                                <button className="bg-red-500 text-white px-6 py-2 rounded-lg font-plus-jakarta-sans font-semibold hover:bg-red-600 transition-colors duration-300">
                                    Buy Now
                                </button>
                            </div>
                        </div>

                        {/* Event Card 2 - Duplicate */}
                        <div className="bg-white rounded-lg p-6 mb-6 shadow-lg">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M23 19C23 19.5304 22.7893 20.0391 22.4142 20.4142C22.0391 20.7893 21.5304 21 21 21H3C2.46957 21 1.96086 20.7893 1.58579 20.4142C1.21071 20.0391 1 19.5304 1 19V8C1 7.46957 1.21071 6.96086 1.58579 6.58579C1.96086 6.21071 2.46957 6 3 6H7L9 4H15L17 6H21C21.5304 6 22.0391 6.21071 22.4142 6.58579C22.7893 6.96086 23 7.46957 23 8V19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                            <path d="M12 17C14.2091 17 16 15.2091 16 13C16 10.7909 14.2091 9 12 9C9.79086 9 8 10.7909 8 13C8 15.2091 9.79086 17 12 17Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    </div>
                                    <span className="font-plus-jakarta-sans font-semibold text-gray-700">Weddings</span>
                                </div>
                                <span className="font-plus-jakarta-sans font-semibold text-gray-700">Kano</span>
                            </div>
                            <h3 className="font-plus-jakarta-sans font-bold text-black text-2xl mb-2">Ashraf & Sultana</h3>
                            <p className="font-jost text-gray-600 mb-2">Kano, Nigeria</p>
                            <p className="font-jost text-gray-600 mb-4">8/8/2024 • 4:00:00 PM</p>
                            <p className="font-jost text-gray-500 mb-4">No description available</p>
                            <div className="flex items-center justify-between">
                                <span className="font-jost text-gray-600">invitation</span>
                                <button className="bg-red-500 text-white px-6 py-2 rounded-lg font-plus-jakarta-sans font-semibold hover:bg-red-600 transition-colors duration-300">
                                    Buy Now
                                </button>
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