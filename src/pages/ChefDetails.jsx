import gsap from "gsap";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import img7 from "./../assets/images/About-Us/meet-our-exclusive-7.png";

const ChefDetails = () => {
  useEffect(() => {
    const progressBars = document.querySelectorAll('.progress-bar');

    const animateProgressBar = (progressBar) => {
      const percentage = progressBar.getAttribute('data-percentage');
      const progressContent = progressBar.querySelector('.progress-content');
      const progressNumberMark = progressBar.querySelector(
        '.progress-number-mark'
      );
      const percentText = progressNumberMark.querySelector('.percent');

      if (!percentage || !progressContent || !progressNumberMark || !percentText) return;

      // Animate the width of the progress bar
      gsap.to(progressContent, {
        width: percentage,
        duration: 2,
      });

      // Animate the position and text of the number mark
      gsap.to(progressNumberMark, {
        left: percentage,
        duration: 2,
        onUpdate: function () {
          const currentWidth = parseFloat(
            gsap.getProperty(progressContent, 'width'));
          const totalWidth = parseFloat(
            gsap.getProperty(progressBar, 'offsetWidth'));
          const progress = Math.round((currentWidth / totalWidth) * 100);
          percentText.innerHTML = progress + '%';
        },
      });

      // Ensure the progress number mark is visible
      progressNumberMark.classList.remove('hidden');
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateProgressBar(entry.target);
            observer.unobserve(entry.target); // Stop observing once animated
          }
        });
      },
      { threshold: 0.5 }
    );

    progressBars.forEach((progressBar) => observer.observe(progressBar));

    // Cleanup observer on unmount
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* <!-- chef details --> */}
      <section className="team-member-info py-[70px] md:pt-[135px] md:pb-[139px] fade-in">
        <div className="max-w-[891px] mx-auto px-4">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 lg:col-span-6">
              <div className="wow overlay-anim zoom-effect overflow-hidden">
                <img
                  className="w-full h-full"
                  src={img7}
                  alt=""
                />
              </div>
            </div>
            <div className="col-span-12 lg:col-span-6 team-bio">
              <h4 className="font-plus-jakarta-sans font-medium text-[30px] leading-[26px] text-white mb-[31px]">
                Anthony Jeferson
              </h4>
              <div className="divide-y divide-Light-Gray max-w-[516px]">
                <div className="flex items-center gap-4 font-plus-jakarta-sans font-medium text-lg leading-[28px] text-white py-4">
                  <p>Position</p>
                  <p>:</p>
                  <p>Co Founder</p>
                </div>
                <div className="flex items-center gap-4 font-plus-jakarta-sans font-medium text-lg leading-[28px] text-white py-4">
                  <p>Practice Area</p>
                  <p>:</p>
                  <p>Realestate Agent</p>
                </div>
                <div className="flex items-center gap-4 font-plus-jakarta-sans font-medium text-lg leading-[28px] text-white py-4">
                  <p>Experience </p>
                  <p>:</p>
                  <p>12 Years</p>
                </div>
                <div className="flex items-center gap-4 font-plus-jakarta-sans font-medium text-lg leading-[28px] text-white py-4">
                  <p>Phone </p>
                  <p>:</p>
                  <p>(880)9958 4512 15</p>
                </div>
                <div className="flex items-center gap-4 font-plus-jakarta-sans font-medium text-lg leading-[28px] text-white py-4">
                  <p>Website</p>
                  <p>:</p>
                  <p>themeshala.com</p>
                </div>
                <div className="flex items-center gap-4 font-plus-jakarta-sans font-medium text-lg leading-[28px] text-white py-4">
                  <p>Email </p>
                  <p>:</p>
                  <p>info@themeshala.com</p>
                </div>
              </div>
              <ul className="flex items-center justify-start gap-[10px]">
                <li>
                  <Link
                    className="border rounded-full w-[45px] h-[45px] inline-flex items-center justify-center border-International-Orange text-International-Orange hover:bg-International-Orange hover:text-white transition-all ease-linear duration-300"
                    to="#"
                  >
                    <i className="fa-brands fa-facebook-f"></i>
                  </Link>
                </li>
                <li>
                  <Link
                    className="border rounded-full w-[45px] h-[45px] inline-flex items-center justify-center border-International-Orange text-International-Orange hover:bg-International-Orange hover:text-white transition-all ease-linear duration-300"
                    to="#"
                  >
                    <i className="fa-brands fa-instagram"></i>
                  </Link>
                </li>
                <li>
                  <Link
                    className="border rounded-full w-[45px] h-[45px] inline-flex items-center justify-center border-International-Orange text-International-Orange hover:bg-International-Orange hover:text-white transition-all ease-linear duration-300"
                    to="#"
                  >
                    <i className="fa-brands fa-twitter"></i>
                  </Link>
                </li>
                <li>
                  <Link
                    className="border rounded-full w-[45px] h-[45px] inline-flex items-center justify-center border-International-Orange text-International-Orange hover:bg-International-Orange hover:text-white transition-all ease-linear duration-300"
                    to="#"
                  >
                    <i className="fa-brands fa-linkedin-in"></i>
                  </Link>
                </li>
              </ul>
            </div>
            <div className="col-span-12">
              <div className="summary">
                <h5 className="font-plus-jakarta-sans font-semibold text-[30px] leading-[40px] text-white mb-5">
                  Summary​
                </h5>
                <p className="font-plus-jakarta-sans font-normal text-base leading-[26px] text-white mb-14">
                  The Consulting is an individual certified to have a varying
                  degree of knowledge of general involved in exercise
                  prescription and instruction. They motivate clients by setting
                  goals and providing feedback and accountability to clients.
                  Consulting also measure their client’s strengths.The
                  Consulting is an individual certified to have a varying degree
                  of knowledge of general involved in exercise prescription and
                  instruction. They motivate clients by setting goals and
                  providing feedback and accountability to clients. Consulti
                </p>
              </div>
            </div>
            <div className="col-span-12 professional-details">
              <hr className="border-Lime-Green/10" />
              <div className="grid grid-cols-12 gap-4 py-20">
                <div className="col-span-12 lg:col-span-6 skills">
                  <h4 className="font-plus-jakarta-sans font-semibold text-[24px] leading-[30px] text-white mb-[42px]">
                    Skills
                  </h4>
                  <div className="progress-bar" data-percentage="85%">
                    <h4 className="progress-title-holder">
                      <span className="progress-title">Development</span>
                      <span className="progress-number-wrapper">
                        <span className="progress-number-mark">
                          <span className="percent"></span>
                          <span className="down-arrow"></span>
                        </span>
                      </span>
                    </h4>
                    <div className="progress-content-outter">
                      <div className="progress-content"></div>
                    </div>
                  </div>
                  <div className="progress-bar" data-percentage="93%">
                    <h4 className="progress-title-holder">
                      <span className="progress-title">Marketing</span>
                      <span className="progress-number-wrapper">
                        <span className="progress-number-mark">
                          <span className="percent"></span>
                          <span className="down-arrow"></span>
                        </span>
                      </span>
                    </h4>
                    <div className="progress-content-outter">
                      <div className="progress-content"></div>
                    </div>
                  </div>
                  <div className="progress-bar" data-percentage="72%">
                    <h4 className="progress-title-holder">
                      <span className="progress-title">IT Management</span>
                      <span className="progress-number-wrapper">
                        <span className="progress-number-mark">
                          <span className="percent"></span>
                          <span className="down-arrow"></span>
                        </span>
                      </span>
                    </h4>
                    <div className="progress-content-outter">
                      <div className="progress-content"></div>
                    </div>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-6 experience">
                  <h4 className="font-plus-jakarta-sans font-semibold text-[24px] leading-[30px] text-white mb-[42px]">
                    Experience
                  </h4>
                  <div className="flex items-start gap-4 flex-col mb-10">
                    <p className="flex items-center justify-between w-full font-plus-jakarta-sans font-semibold text-[18px] leading-[28px] text-white">
                      <span>UI/UX Lead Designer</span>
                      <span>2022 - PRESENT</span>
                    </p>
                    <span className="font-manrope font-normal text-[17px] leading-[30px] text-white">
                      Google
                    </span>
                  </div>
                  <div className="flex items-start gap-4 flex-col mb-10">
                    <p className="flex items-center justify-between w-full  font-plus-jakarta-sans font-semibold text-[18px] leading-[28px] text-white">
                      <span>Senior Engineer (CSE)</span>
                      <span>2020 - 2022</span>
                    </p>
                    <span className="font-manrope font-normal text-[17px] leading-[30px] text-white">
                      Awards.com
                    </span>
                  </div>
                  <div className="flex items-start gap-4 flex-col">
                    <p className="flex items-center justify-between w-full  font-plus-jakarta-sans font-semibold text-[18px] leading-[28px] text-white">
                      <span>IT Manager &amp; Consultant</span>
                      <span>2018 - 2019</span>
                    </p>
                    <span className="font-manrope font-normal text-[17px] leading-[30px] text-white">
                      Microsoft
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-span-12 career-details">
              <hr className="border-Lime-Green/10" />
              <div className="grid grid-cols-12 gap-4 py-20">
                <div className="col-span-12 lg:col-span-6 experience lg:pr-[90px]">
                  <h4 className="font-plus-jakarta-sans font-semibold text-[24px] leading-[30px] text-white mb-[42px]">
                    Education
                  </h4>
                  <div className="text-white mb-10">
                    <p className="font-inter flex items-center justify-between">
                      <span className="font-semibold text-[18px] leading-[28px] mb-4">
                        Global University
                        <sup>of California</sup>
                      </span>
                      <span>2018</span>
                    </p>
                    <span className="font-manrope font-normal text-[16px] leading-[30px]">
                      BSC in CSE
                    </span>
                  </div>
                  <div className="text-white mb-10">
                    <p className="font-inter flex items-center justify-between mb-4">
                      <span>
                        Stanford University
                        <sup>of USA</sup>
                      </span>
                      <span>2015</span>
                    </p>
                    <span className="font-manrope font-normal text-[16px] leading-[30px]">
                      Diploma in CSE
                    </span>
                  </div>
                  <div className="text-white">
                    <p className="font-inter flex items-center justify-between mb-4">
                      <span>
                        Kolom University
                        <sup>of UK</sup>
                      </span>
                      <span>2013</span>
                    </p>
                    <span className="font-manrope font-normal text-[16px] leading-[30px]">
                      Business Study
                    </span>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-6 experience">
                  <h4 className="font-plus-jakarta-sans font-semibold text-[24px] leading-[30px] text-white mb-[42px]">
                    Awards
                  </h4>
                  <div className="font-inter text-white mb-10">
                    <p className="flex items-center justify-between mb-4">
                      <span>UX Designer</span>
                      <span>2022</span>
                    </p>
                    <span>Best designer awards</span>
                    <hr className="border-Lime-Green/10 mt-5" />
                  </div>
                  <div className="font-inter text-white mb-10">
                    <p className="flex items-center justify-between mb-4">
                      <span>Product Designer</span>
                      <span>2020</span>
                    </p>
                    <span>Best designer awards</span>
                    <hr className="border-Lime-Green/10 mt-5" />
                  </div>
                  <div className="font-inter text-white mb-10">
                    <p className="flex items-center justify-between mb-4">
                      <span>Lead Designer</span>
                      <span>2018</span>
                    </p>
                    <span>Best designer awards</span>
                    <hr className="border-Lime-Green/10 mt-5" />
                  </div>
                  <div className="font-inter text-white mb-10">
                    <p className="flex items-center justify-between mb-4">
                      <span>UX Project Manager</span>
                      <span>2016</span>
                    </p>
                    <span>Best designer awards</span>
                    <hr className="border-Lime-Green/10 mt-5" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- chef details --> */}
    </>
  );
};

export default ChefDetails;
