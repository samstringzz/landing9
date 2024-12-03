import { useState } from "react";
import { Link } from "react-router-dom";
import star from "./../assets/images/shop-details/full-star.png";
import shopDetails1 from "./../assets/images/shop-details/shop-details-1.png";

const ShopDetails = () => {
  const [value, setValue] = useState(1); // Default value set to 1
  const [activeTab, setActiveTab] = useState("description");
  const minValue = 1; // Minimum value allowed, can be adjusted dynamically

  const increment = () => {
    setValue((prev) => prev + 1);
  };

  const decrement = () => {
    setValue((prev) => (prev > minValue ? prev - 1 : prev));
  };

  const handleInputChange = (e) => {
    const newValue = parseInt(e.target.value, 10);

    // Ensure only valid numbers greater than or equal to `minValue` are accepted
    if (!isNaN(newValue) && newValue >= minValue) {
      setValue(newValue);
    } else if (e.target.value === "") {
      setValue(minValue);
    }
  };

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
  };

  return (
    <>
      {/* <!-- shop-details --> */}
      <div className="shop-details py-[120px] fade-in">
        <div className="container">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 lg:col-span-6">
              <div className="img wow overlay-anim zoom-effect overflow-hidden">
                <img className="w-full h-full" src={shopDetails1} alt="" />
              </div>
            </div>
            <div className="col-span-12 lg:col-span-6">
              <h2 className="skew-up font-plus-jakarta-sans font-semibold text-[40px] md:text-[65px] leading-[70px] text-white mb-5">
                Chicken Burger
              </h2>
              <div className="flex items-center justify-start gap-[18px] mb-[11px]">
                <ul className="flex items-center justify-start gap-1">
                  {[...Array(5)].map((i) => (
                    <li
                      key={i}
                      className="w-5 h-5 flex items-center justify-center text-white"
                    >
                      <img className="w-full h-full" src={star} alt="" />
                    </li>
                  ))}
                </ul>
                <p className="font-jost font-normal text-[20px] leading-[28px] text-white">
                  (<span>0</span> customer review)
                </p>
              </div>
              <p className="font-CormorantInfant font-bold text-[25px] leading-[30px] text-white mb-[21px]">
                $20.00
              </p>
              <p className="border-b border-dashed border-International-Orange relative after:absolute after:top-1/2 after:-translate-y-1/2 after:left-0 after:w-[7px] after:h-[7px] after:bg-white after:rounded-full before:absolute before:top-1/2 before:-translate-y-1/2 before:right-0 before:w-[7px] before:h-[7px] before:bg-white before:rounded-full mb-[31px]"></p>
              <p className="font-jost font-normal text-[20px] leading-[25px] text-white mb-5">
                Interactively procrastinate high-payoff content without backward
                compatible data uickly cultivate optimal processes and tactical
                via accurate e-markets.
              </p>
              <div className="mb-[31px]">
                <form className="flex items-center gap-7">
                  <div className="flex items-center w-[98px] h-[68px] border border-International-Orange pr-2">
                    <input
                      type="text"
                      id="bedrooms-input"
                      aria-describedby="helper-text-explanation"
                      className="bg-transparent w-full border-0 font-josefinsans font-medium text-[22px] leading-[27px] text-white"
                      placeholder=""
                      value={value}
                      onChange={handleInputChange}
                      required
                    />
                    <div className="flex flex-col gap-3">
                      <button
                        type="button"
                        id="increment-button"
                        onClick={increment}
                        className=""
                      >
                        <svg
                          width="17"
                          height="10"
                          viewBox="0 0 17 10"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M1.80664 9L8.80664 2L15.8066 9"
                            stroke="white"
                            stroke-width="1.8"
                            stroke-miterlimit="10"
                            stroke-linecap="round"
                          />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={decrement}
                        id="decrement-button"
                        data-input-counter-decrement="bedrooms-input"
                        className=""
                      >
                        <svg
                          width="17"
                          height="10"
                          viewBox="0 0 17 10"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M15.8066 1.5L8.80664 8.5L1.80664 1.5"
                            stroke="white"
                            stroke-width="1.8"
                            stroke-miterlimit="10"
                            stroke-linecap="round"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="font-jost font-medium text-[22px] leading-[68px] text-white px-[62px] border border-International-Orange hover:bg-International-Orange transition-all ease-linear duration-300"
                  >
                    Add to cart
                  </button>
                </form>
              </div>
              <p className="font-jost font-medium text-[22px] leading-[47px] text-white">
                <span className="text-International-Orange">#no:</span> 0010
              </p>
              <p className="font-jost font-medium text-[22px] leading-[47px] text-white">
                <span className="text-International-Orange">CATEGORY:</span>{" "}
                Food
              </p>
              <p className="font-jost font-medium text-[22px] leading-[47px] text-white">
                <span className="text-International-Orange">TAGS:</span> 0010
              </p>
              <p className="font-jost font-medium text-[22px] leading-[47px] text-white flex items-center gap-2">
                <span className="text-International-Orange inline-block">
                  SHARE :
                </span>
                <span className="inline-flex items-center justify-start gap-2">
                  <Link className="text-sm block" to="#">
                    <i className="fa-brands fa-facebook-f"></i>
                  </Link>
                  <Link className="text-sm block" to="#">
                    <i className="fa-brands fa-instagram"></i>
                  </Link>
                  <Link className="text-sm block" to="#">
                    <i className="fa-brands fa-twitter"></i>
                  </Link>
                  <Link className="text-sm block" to="#">
                    <i className="fa-brands fa-linkedin-in"></i>
                  </Link>
                </span>
              </p>
            </div>
            <div className="col-span-12">
              <div>
                <ul
                  className="flex flex-wrap font-medium text-center gap-[50px] mb-[25px]"
                  id="default-tab"
                  data-tabs-toggle="#default-tab-content"
                  role="tablist"
                >
                  <li role="presentation">
                    <button
                      className={`inline-block font-jost font-medium text-[15px] leading-[11px] ${
                        activeTab === "description"
                          ? "text-International-Orange"
                          : "text-white hover:!text-International-Orange"
                      }`}
                      onClick={() => handleTabClick("description")}
                      type="button"
                      role="tab"
                      aria-controls="description"
                      aria-selected={activeTab === "description"}
                    >
                      Description
                    </button>
                  </li>
                  <li role="presentation">
                    <button
                      className={`inline-block font-jost font-medium text-[15px] leading-[11px] ${
                        activeTab === "reviews"
                          ? "text-International-Orange"
                          : "text-white hover:!text-International-Orange"
                      }`}
                      onClick={() => handleTabClick("reviews")}
                      type="button"
                      role="tab"
                      aria-controls="reviews"
                      aria-selected={activeTab === "reviews"}
                    >
                      Reviews (0)
                    </button>
                  </li>
                </ul>
                <p className="border-b border-dashed border-International-Orange relative after:absolute after:top-1/2 after:-translate-y-1/2 after:left-0 after:w-[7px] after:h-[7px] after:bg-International-Orange after:rounded-full before:absolute before:top-1/2 before:-translate-y-1/2 before:right-0 before:w-[7px] before:h-[7px] before:bg-International-Orange before:rounded-full mb-[31px]"></p>
              </div>
              <div id="default-tab-content">
                {activeTab === "description" && (
                  <div
                    id="description"
                    role="tabpanel"
                    aria-labelledby="description-tab"
                  >
                    <h2 className="font-plus-jakarta-sans font-semibold text-[25px] md:text-[40px] leading-[43px] text-white mb-[19px]">
                      Description
                    </h2>
                    <p className="font-jost font-normal text-[18px] md:text-[20px] leading-[25px] text-white">
                      Progressively maintain extensive infomediaries via
                      extensible niches. Dramatically disseminate standardized
                      metrics resource leveling processes. Objectively pursue
                      diverse catalysts for change for interoperable
                      meta-services. Proactively fabricate one-to-one materials
                      effective e-business. Completely synergize scalable
                      e-commerce rather than high standards in e-services.
                      Assertively iterate resource-maximizing products
                      leading-edge intellectual capital.
                    </p>
                  </div>
                )}
                {activeTab === "reviews" && (
                  <div
                    id="reviews"
                    role="tabpanel"
                    aria-labelledby="reviews-tab"
                  >
                    <h2 className="font-plus-jakarta-sans font-semibold text-[25px] md:text-[40px] leading-[43px] text-white mb-[19px]">
                      Reviews
                    </h2>
                    <p className="font-jost font-normal text-[18px] md:text-[20px] leading-[25px] text-white">
                      Progressively maintain extensive infomediaries via
                      extensible niches. Dramatically disseminate standardized
                      metrics resource leveling processes. Objectively pursue
                      diverse catalysts for change for interoperable
                      meta-services. Proactively fabricate one-to-one materials
                      effective e-business. Completely synergize scalable
                      e-commerce rather than high standards in e-services.
                      Assertively iterate resource-maximizing products
                      leading-edge intellectual capital.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- shop-details --> */}
    </>
  );
};

export default ShopDetails;
