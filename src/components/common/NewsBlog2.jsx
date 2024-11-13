import React from 'react';
import { Link } from 'react-router-dom';
import newsBlog1 from "./../../assets/images/home-2/news-blog-1.png";
import newsBlog2 from "./../../assets/images/home-2/news-blog-2.png";
import newsBlog3 from "./../../assets/images/home-2/news-blog-3.png";
import MarqueeSlider from './MarqueeSlider';

const NewsBlog2 = () => {
  return (
    <>
      <div className="news-blog pt-[140px] relative overflow-hidden fade-in">
        <div className="container pb-[140px]">
            <div className="img-1 absolute top-[6rem] right-0 -z-[1]">
                <img src="./assets/images/home-2/pizza.png" alt=""/>
            </div>
            <div className="grid grid-cols-12 gap-6">
                <div className="col-span-12 text-center mb-[70px]">
                    <h2
                        className="subtitle font-satisfy font-normal text-Bright-Orange flex items-center justify-center gap-[15px] mb-[19px]">
                        <span>
                            <svg width="13" height="30" viewBox="0 0 13 30" fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M9.02392 28.6457L7.97935 17.6722C9.169 17.5219 10.2426 17.1711 11.1421 16.6701C12.3607 15.9518 13.0281 15.0165 12.9991 14.0144L12.9701 11.2919L12.4768 0.418535C12.4478 0.201403 12.1286 0.000973324 11.7224 0.000973324C11.2872 -0.0157292 10.939 0.184701 10.91 0.435238L10.5908 10.5903L7.66018 10.6071L7.25396 0.435238C7.22494 0.201404 6.87675 0.000973324 6.47053 0.000973324C6.00628 -0.0157292 5.62907 0.184701 5.62907 0.451941L5.3099 10.6071L2.3793 10.6238L1.94406 0.451941C1.91504 0.234808 1.59587 0.0343784 1.18965 0.0343784C0.754411 0.0176759 0.40622 0.218106 0.377205 0.468643L0 11.3253L0.0290154 14.0645C0.0290154 15.8349 2.23422 17.3215 5.1358 17.6889L4.43942 28.6624C4.43942 28.6847 4.43942 28.707 4.43942 28.7292C4.49745 29.4475 5.54202 30.032 6.81872 29.9986C8.0664 29.9819 9.08195 29.3639 9.02392 28.6457Z"
                                    fill="#FB9015" />
                            </svg>
                        </span>
                        News &amp; Blogs
                    </h2>
                    <h1 className="title font-plus-jakarta-sans font-semibold text-white skew-up">
                        Get Every Single Updates
                    </h1>
                </div>
                <div className="col-span-12 md:col-span-6 lg:col-span-4 bg-Deep-Teal">
                    <div className="border border-light-coral/30 py-5 lg:py-[37px] px-4 lg:px-[32px]">
                        <p
                            className="font-manrope font-medium text-[12px] lg:text-[16px] leading-[22px] text-Gray mb-2 lg:mb-[13px]">
                            UI Design |
                            <span className="text-Bright-Orange">17 Dec 2024</span>
                        </p>
                        <h2
                            className="font-Playfair-Display font-bold text-[20px] lg:text-[30px] leading-[40px] text-white mb-5 lg:mb-[38px]">
                            You’re Still Not Using Digital Tools?
                        </h2>
                        <div className="img w-full h-full mb-[25px] wow overlay-anim zoom-effect overflow-hidden">
                            <img className="w-full h-full" src={newsBlog1} alt=""/>
                        </div>
                        <Link to="blog-details.html" className="flex items-center justify-between">
                            <span className="font-manrope font-semibold text-[18px] leading-[24px] text-white">Read
                                More</span>
                            <span
                                className="w-10 h-10 rounded-full border border-Bright-Orange flex items-center justify-center">
                                <svg width="14" height="13" viewBox="0 0 14 13" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M1.77 10.3052L11.9072 3.44835M3.51953 1.2417L12.583 2.99123L10.8335 12.0547"
                                        stroke="white" stroke-width="1.5" stroke-linecap="square"
                                        stroke-linejoin="round" />
                                </svg>
                            </span>
                        </Link>
                    </div>
                </div>
                <div className="col-span-12 md:col-span-6 lg:col-span-4 bg-Deep-Teal">
                    <div className="border border-light-coral/30 py-5 lg:py-[37px] px-4 lg:px-[32px]">
                        <p className="text-[12px] lg:text-[16px] leading-[22px] text-Gray mb-2 lg:mb-[13px]">
                            UI Design |
                            <span className="text-Bright-Orange">19 Dec 2024</span>
                        </p>
                        <h2
                            className="font-Playfair-Display font-bold text-[20px] lg:text-[30px] leading-[40px] text-white mb-5 lg:mb-[38px]">
                            What is Digital Agency Marketing
                        </h2>
                        <div className="img w-full h-full mb-[25px] wow overlay-anim zoom-effect overflow-hidden">
                            <img className="w-full h-full" src={newsBlog2} alt=""/>
                        </div>
                        <Link to="blog-details.html" className="flex items-center justify-between">
                            <span className="font-manrope font-semibold text-[18px] leading-[24px] text-white">Read
                                More</span>
                            <span
                                className="w-10 h-10 rounded-full border border-Bright-Orange flex items-center justify-center">
                                <svg width="14" height="13" viewBox="0 0 14 13" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M1.77 10.3052L11.9072 3.44835M3.51953 1.2417L12.583 2.99123L10.8335 12.0547"
                                        stroke="white" stroke-width="1.5" stroke-linecap="square"
                                        stroke-linejoin="round" />
                                </svg>
                            </span>
                        </Link>
                    </div>
                </div>
                <div className="col-span-12 md:col-span-6 lg:col-span-4 bg-Deep-Teal">
                    <div className="border border-light-coral/30 py-5 lg:py-[37px] px-4 lg:px-[32px]">
                        <p
                            className="font-manrope font-medium text-[12px] lg:text-[16px] leading-[22px] text-Gray mb-2 lg:mb-[13px]">
                            UI Design |
                            <span className="text-Bright-Orange">22 Dec 2024</span>
                        </p>
                        <h2
                            className="font-Playfair-Display font-bold text-[20px] lg:text-[30px] leading-[40px] text-white mb-5 lg:mb-[38px]">
                            Innovation Junction Exploring Cutting
                        </h2>
                        <div className="img w-full h-full mb-[25px] wow overlay-anim zoom-effect overflow-hidden">
                            <img className="w-full h-full" src={newsBlog3} alt=""/>
                        </div>
                        <Link to="blog-details.html" className="flex items-center justify-between">
                            <span className="font-manrope font-semibold text-[18px] leading-[24px] text-white">Read
                                More</span>
                            <span
                                className="w-10 h-10 rounded-full border border-Bright-Orange flex items-center justify-center">
                                <svg width="14" height="13" viewBox="0 0 14 13" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M1.77 10.3052L11.9072 3.44835M3.51953 1.2417L12.583 2.99123L10.8335 12.0547"
                                        stroke="white" stroke-width="1.5" stroke-linecap="square"
                                        stroke-linejoin="round" />
                                </svg>
                            </span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
       <MarqueeSlider/>
    </div>
    </>
  );
};

export default NewsBlog2;