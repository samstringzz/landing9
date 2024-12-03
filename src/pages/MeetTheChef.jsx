import { Link } from "react-router-dom";
import meetOurExclusive5 from "../assets/images/About-Us/meet-our-exclusive-5.png";
import meetOurExclusive6 from "../assets/images/About-Us/meet-our-exclusive-6.png";
import meetOurExclusive7 from "../assets/images/About-Us/meet-our-exclusive-7.png";
import meetOurExclusive8 from "../assets/images/About-Us/meet-our-exclusive-8.png";
import heroBg from "../assets/images/blog-details/hero-bg.png";
import meetOurExclusive1 from "../assets/images/home-1/meet-our-exclusive-1.png";
import meetOurExclusive2 from "../assets/images/home-1/meet-our-exclusive-2.png";
import meetOurExclusive3 from "../assets/images/home-1/meet-our-exclusive-3.png";
import meetOurExclusive4 from "../assets/images/home-1/meet-our-exclusive-4.png";
import shape from "../assets/images/shape.png";
import SubPageBanner from "../components/banner/SubPageBanner";

const MeetTheChef = () => {
  return (
    <>
      {/* banner */}
      <SubPageBanner heroBg={heroBg} />
      {/* <!-- meet our exclusive --> */}
      <div className="meet-our-exclusive bg-texture bg-no-repeat bg-cover bg-center py-[70px] md:pt-[135px] md:pb-[139px] relative fade-in overflow-hidden">
        <div className="img-2 absolute -bottom-[16rem] left-0 -z-10">
          <img src={shape} alt="" />
        </div>
        <div className="container">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 text-center mb-5 md:mb-[73px]">
              <h2 className="section-subtitle font-satisfy font-normal subtitle text-International-Orange flex items-center justify-center gap-[15px]">
                <span>
                  <svg
                    width="13"
                    height="30"
                    viewBox="0 0 13 30"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9.02392 28.6457L7.97935 17.6722C9.169 17.5219 10.2426 17.1711 11.1421 16.6701C12.3607 15.9518 13.0281 15.0165 12.9991 14.0144L12.9701 11.2919L12.4768 0.418535C12.4478 0.201403 12.1286 0.000973324 11.7224 0.000973324C11.2872 -0.0157292 10.939 0.184701 10.91 0.435238L10.5908 10.5903L7.66018 10.6071L7.25396 0.435238C7.22494 0.201404 6.87675 0.000973324 6.47053 0.000973324C6.00628 -0.0157292 5.62907 0.184701 5.62907 0.451941L5.3099 10.6071L2.3793 10.6238L1.94406 0.451941C1.91504 0.234808 1.59587 0.0343784 1.18965 0.0343784C0.754411 0.0176759 0.40622 0.218106 0.377205 0.468643L0 11.3253L0.0290154 14.0645C0.0290154 15.8349 2.23422 17.3215 5.1358 17.6889L4.43942 28.6624C4.43942 28.6847 4.43942 28.707 4.43942 28.7292C4.49745 29.4475 5.54202 30.032 6.81872 29.9986C8.0664 29.9819 9.08195 29.3639 9.02392 28.6457Z"
                      fill="#DF3F01"
                    />
                  </svg>
                </span>
                Meet Our Exclusive
              </h2>
              <h1 className="skew-up title font-plus-jakarta-sans font-semibold text-white">
                Exclusive &amp; Master Chefs
              </h1>
            </div>
            <div
              className="col-span-12 md:col-span-6 lg:col-span-3 social-link-wrapper mb-[32px] md:mb-[59px] wow bounceInUp"
              data-wow-duration="1s"
              data-wow-delay=".5s"
            >
              <div className="img max-h-[290px] md:max-h-[300px] xl:max-h-[354px] w-full h-full mb-[25px] relative wow overlay-anim zoom-effect overflow-hidden">
                <img
                  className="w-full h-full"
                  src={meetOurExclusive1}
                  alt=""
                />
                <ul className="absolute bottom-0 right-0 social-icon hidden social-links">
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-facebook-f"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-twitter"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-instagram"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-youtube"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Link
                    to="/the-chef-single"
                    className="block font-plus-jakarta-sans font-semibold text-white meet-our-master-teams-name"
                  >
                    Jimmie K. Cryer
                  </Link>
                  <p className="font-jost font-medium  text-International-Orange meet-our-master-teams-designation">
                    Ceo &amp; Founder{" "}
                  </p>
                </div>
                <div>
                  <button className="w-[42px] h-[42px] rounded-full bg-white/10 flex items-center justify-center share-panel-icons toggle-button">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6.17963 0.89996L6.19966 6.28801L0.813128 6.26646L0.819197 7.89925L6.20573 7.92079L6.22576 13.3088L7.85808 13.3154L7.83805 7.92732L13.2246 7.94887L13.2185 6.31608L7.83198 6.29454L7.81195 0.906489L6.17963 0.89996Z"
                        fill="white"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <div
              className="col-span-12 md:col-span-6 lg:col-span-3 social-link-wrapper mb-[32px] md:mb-[59px] wow bounceInUp"
              data-wow-duration="1s"
              data-wow-delay="1s"
            >
              <div className="img max-h-[290px] md:max-h-[300px] xl:max-h-[354px] w-full h-full mb-[25px] relative wow overlay-anim zoom-effect overflow-hidden">
                <img
                  className="w-full h-full"
                  src={meetOurExclusive2}
                  alt=""
                />
                <ul className="absolute bottom-0 right-0 social-icon hidden social-links">
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-facebook-f"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-twitter"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-instagram"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-youtube"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Link
                    to="/the-chef-single"
                    className="block font-plus-jakarta-sans font-semibold text-white meet-our-master-teams-name"
                  >
                    Keneth Conroy
                  </Link>
                  <p className="font-jost font-medium text-International-Orange meet-our-master-teams-designation">
                    Senior Chef
                  </p>
                </div>
                <div>
                  <button className="w-[42px] h-[42px] rounded-full bg-white/10 flex items-center justify-center share-panel-icons toggle-button">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6.17963 0.89996L6.19966 6.28801L0.813128 6.26646L0.819197 7.89925L6.20573 7.92079L6.22576 13.3088L7.85808 13.3154L7.83805 7.92732L13.2246 7.94887L13.2185 6.31608L7.83198 6.29454L7.81195 0.906489L6.17963 0.89996Z"
                        fill="white"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <div
              className="col-span-12 md:col-span-6 lg:col-span-3 social-link-wrapper mb-[32px] md:mb-[59px] wow bounceInUp"
              data-wow-duration="1s"
              data-wow-delay="1.5s"
            >
              <div className="img max-h-[290px] md:max-h-[300px] xl:max-h-[354px] w-full h-full mb-[25px] relative wow overlay-anim zoom-effect overflow-hidden">
                <img
                  className="w-full h-full"
                  src={meetOurExclusive3}
                  alt=""
                />
                <ul className="absolute bottom-0 right-0 social-icon hidden social-links">
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-facebook-f"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-twitter"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-instagram"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-youtube"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Link
                    to="/the-chef-single"
                    className="block font-plus-jakarta-sans font-semibold meet-our-master-teams-name text-white"
                  >
                    Antony Taylor
                  </Link>
                  <p className="font-jost font-medium meet-our-master-teams-designation text-International-Orange">
                    Assistant chef{" "}
                  </p>
                </div>
                <div>
                  <button className="w-[42px] h-[42px] rounded-full bg-white/10 flex items-center justify-center share-panel-icons toggle-button">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6.17963 0.89996L6.19966 6.28801L0.813128 6.26646L0.819197 7.89925L6.20573 7.92079L6.22576 13.3088L7.85808 13.3154L7.83805 7.92732L13.2246 7.94887L13.2185 6.31608L7.83198 6.29454L7.81195 0.906489L6.17963 0.89996Z"
                        fill="white"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <div
              className="col-span-12 md:col-span-6 lg:col-span-3 social-link-wrapper mb-[32px] md:mb-[59px] wow bounceInUp"
              data-wow-duration="1s"
              data-wow-delay="2s"
            >
              <div className="img max-h-[290px] md:max-h-[300px] xl:max-h-[354px] w-full h-full mb-[25px] relative wow overlay-anim zoom-effect overflow-hidden">
                <img
                  className="w-full h-full"
                  src={meetOurExclusive4}
                  alt=""
                />
                <ul className="absolute bottom-0 right-0 social-icon hidden social-links">
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-facebook-f"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-twitter"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-instagram"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-youtube"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Link
                    to="/the-chef-single"
                    className="block font-plus-jakarta-sans font-semibold meet-our-master-teams-name text-white"
                  >
                    Jame Radley
                  </Link>
                  <p className="font-jost font-medium meet-our-master-teams-designation text-International-Orange">
                    Chef Cook
                  </p>
                </div>
                <div>
                  <button className="w-[42px] h-[42px] rounded-full bg-white/10 flex items-center justify-center share-panel-icons toggle-button">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6.17963 0.89996L6.19966 6.28801L0.813128 6.26646L0.819197 7.89925L6.20573 7.92079L6.22576 13.3088L7.85808 13.3154L7.83805 7.92732L13.2246 7.94887L13.2185 6.31608L7.83198 6.29454L7.81195 0.906489L6.17963 0.89996Z"
                        fill="white"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <div
              className="col-span-12 md:col-span-6 lg:col-span-3 social-link-wrapper mb-[32px] md:mb-[59px] wow bounceInUp"
              data-wow-duration="1s"
              data-wow-delay="2.5s"
            >
              <div className="img max-h-[290px] md:max-h-[300px] xl:max-h-[354px] w-full h-full mb-[25px] relative wow overlay-anim zoom-effect overflow-hidden">
                <img
                  className="w-full h-full"
                  src={meetOurExclusive5}
                  alt=""
                />
                <ul className="absolute bottom-0 right-0 social-icon hidden social-links">
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-facebook-f"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-twitter"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-instagram"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-youtube"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Link
                    to="/the-chef-single"
                    className="block font-plus-jakarta-sans font-semibold text-white meet-our-master-teams-name"
                  >
                    Jimmie K. Cryer
                  </Link>
                  <p className="font-jost font-medium  text-International-Orange meet-our-master-teams-designation">
                    Ceo &amp; Founder{" "}
                  </p>
                </div>
                <div>
                  <button className="w-[42px] h-[42px] rounded-full bg-white/10 flex items-center justify-center share-panel-icons toggle-button">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6.17963 0.89996L6.19966 6.28801L0.813128 6.26646L0.819197 7.89925L6.20573 7.92079L6.22576 13.3088L7.85808 13.3154L7.83805 7.92732L13.2246 7.94887L13.2185 6.31608L7.83198 6.29454L7.81195 0.906489L6.17963 0.89996Z"
                        fill="white"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <div
              className="col-span-12 md:col-span-6 lg:col-span-3 social-link-wrapper mb-[32px] md:mb-[59px] wow bounceInUp"
              data-wow-duration="1s"
              data-wow-delay="3s"
            >
              <div className="img max-h-[290px] md:max-h-[300px] xl:max-h-[354px] w-full h-full mb-[25px] relative wow overlay-anim zoom-effect overflow-hidden">
                <img
                  className="w-full h-full"
                  src={meetOurExclusive6}
                  alt=""
                />
                <ul className="absolute bottom-0 right-0 social-icon hidden social-links">
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-facebook-f"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-twitter"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-instagram"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-youtube"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Link
                    to="/the-chef-single"
                    className="block font-plus-jakarta-sans font-semibold text-white meet-our-master-teams-name"
                  >
                    Keneth Conroy
                  </Link>
                  <p className="font-jost font-medium text-International-Orange meet-our-master-teams-designation">
                    Senior Chef
                  </p>
                </div>
                <div>
                  <button className="w-[42px] h-[42px] rounded-full bg-white/10 flex items-center justify-center share-panel-icons toggle-button">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6.17963 0.89996L6.19966 6.28801L0.813128 6.26646L0.819197 7.89925L6.20573 7.92079L6.22576 13.3088L7.85808 13.3154L7.83805 7.92732L13.2246 7.94887L13.2185 6.31608L7.83198 6.29454L7.81195 0.906489L6.17963 0.89996Z"
                        fill="white"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <div
              className="col-span-12 md:col-span-6 lg:col-span-3 social-link-wrapper mb-[32px] md:mb-[59px] wow bounceInUp"
              data-wow-duration="1s"
              data-wow-delay="3.5s"
            >
              <div className="img max-h-[290px] md:max-h-[300px] xl:max-h-[354px] w-full h-full mb-[25px] relative wow overlay-anim zoom-effect overflow-hidden">
                <img
                  className="w-full h-full"
                  src={meetOurExclusive7}
                  alt=""
                />
                <ul className="absolute bottom-0 right-0 social-icon hidden social-links">
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-facebook-f"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-twitter"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-instagram"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-youtube"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Link
                    to="/the-chef-single"
                    className="block font-plus-jakarta-sans font-semibold meet-our-master-teams-name text-white"
                  >
                    Antony Taylor
                  </Link>
                  <p className="font-jost font-medium meet-our-master-teams-designation text-International-Orange">
                    Assistant chef{" "}
                  </p>
                </div>
                <div>
                  <button className="w-[42px] h-[42px] rounded-full bg-white/10 flex items-center justify-center share-panel-icons toggle-button">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6.17963 0.89996L6.19966 6.28801L0.813128 6.26646L0.819197 7.89925L6.20573 7.92079L6.22576 13.3088L7.85808 13.3154L7.83805 7.92732L13.2246 7.94887L13.2185 6.31608L7.83198 6.29454L7.81195 0.906489L6.17963 0.89996Z"
                        fill="white"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <div
              className="col-span-12 md:col-span-6 lg:col-span-3 social-link-wrapper md:mb-0 wow bounceInUp"
              data-wow-duration="1s"
              data-wow-delay="4s"
            >
              <div className="img max-h-[290px] md:max-h-[300px] xl:max-h-[354px] w-full h-full mb-[25px] relative wow overlay-anim zoom-effect overflow-hidden">
                <img
                  className="w-full h-full"
                  src={meetOurExclusive8}
                  alt=""
                />
                <ul className="absolute bottom-0 right-0 social-icon hidden social-links">
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-facebook-f"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-twitter"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-instagram"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="#"
                      className="py-3 px-3 bg-International-Orange text-white flex items-center justify-center hover:bg-Eerie-Black transition-all ease-linear duration-300"
                    >
                      <i
                        className="fa-brands fa-youtube"
                        aria-hidden="true"
                      ></i>
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Link
                    to="/the-chef-single"
                    className="block font-plus-jakarta-sans font-semibold meet-our-master-teams-name text-white"
                  >
                    Jame Radley
                  </Link>
                  <p className="font-jost font-medium meet-our-master-teams-designation text-International-Orange">
                    Chef Cook
                  </p>
                </div>
                <div>
                  <button className="w-[42px] h-[42px] rounded-full bg-white/10 flex items-center justify-center share-panel-icons toggle-button">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6.17963 0.89996L6.19966 6.28801L0.813128 6.26646L0.819197 7.89925L6.20573 7.92079L6.22576 13.3088L7.85808 13.3154L7.83805 7.92732L13.2246 7.94887L13.2185 6.31608L7.83198 6.29454L7.81195 0.906489L6.17963 0.89996Z"
                        fill="white"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- meet our exclusive --> */}
    </>
  );
};

export default MeetTheChef;
