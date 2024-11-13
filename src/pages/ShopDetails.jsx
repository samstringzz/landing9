import { Link } from "react-router-dom";

const ShopDetails = () => {
  return (
    <>
      {/* <!-- shop-details --> */}
      <div className="shop-details py-[120px] fade-in">
        <div className="container">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 lg:col-span-6">
              <div className="img wow overlay-anim zoom-effect overflow-hidden">
                <img
                  className="w-full h-full"
                  src="./assets/images/shop-details/shop-details-1.png"
                  alt=""
                />
              </div>
            </div>
            <div className="col-span-12 lg:col-span-6">
              <h2 className="skew-up font-plus-jakarta-sans font-semibold text-[40px] md:text-[65px] leading-[70px] text-white mb-5">
                Chicken Burger
              </h2>
              <div className="flex items-center justify-start gap-[18px] mb-[11px]">
                <ul className="flex items-center justify-start gap-1">
                  <li className="w-5 h-5 flex items-center justify-center text-white">
                    <img
                      className="w-full h-full"
                      src="./assets/images/shop-details/full-star.png"
                      alt=""
                    />
                  </li>
                  <li className="w-5 h-5 flex items-center justify-center text-white">
                    <img
                      className="w-full h-full"
                      src="./assets/images/shop-details/full-star.png"
                      alt=""
                    />
                  </li>
                  <li className="w-5 h-5 flex items-center justify-center text-white">
                    <img
                      className="w-full h-full"
                      src="./assets/images/shop-details/full-star.png"
                      alt=""
                    />
                  </li>
                  <li className="w-5 h-5 flex items-center justify-center text-white">
                    <img
                      className="w-full h-full"
                      src="./assets/images/shop-details/full-star.png"
                      alt=""
                    />
                  </li>
                  <li className="w-5 h-5 flex items-center justify-center text-white">
                    <img
                      className="w-full h-full"
                      src="./assets/images/shop-details/half-star.png"
                      alt=""
                    />
                  </li>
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
                      data-input-counter
                      data-input-counter-min="1"
                      aria-describedby="helper-text-explanation"
                      className="bg-transparent w-full border-0 font-josefinsans font-medium text-[22px] leading-[27px] text-white"
                      placeholder=""
                      value="1"
                      required
                    />
                    <div className="flex flex-col gap-3">
                      <button
                        type="button"
                        id="increment-button"
                        data-input-counter-increment="bedrooms-input"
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
                      className="inline-block font-jost font-medium text-[15px] leading-[11px] text-white hover:!text-International-Orange"
                      id="description-tab"
                      data-tabs-target="#description"
                      type="button"
                      role="tab"
                      aria-controls="description"
                      aria-selected="false"
                    >
                      Description
                    </button>
                  </li>
                  <li role="presentation">
                    <button
                      className="inline-block font-jost font-medium text-[15px] leading-[11px] text-white hover:!text-International-Orange"
                      id="reviews-tab"
                      data-tabs-target="#reviews"
                      type="button"
                      role="tab"
                      aria-controls="reviews"
                      aria-selected="false"
                    >
                      Reviews (0)
                    </button>
                  </li>
                </ul>
                <p className="border-b border-dashed border-International-Orange relative after:absolute after:top-1/2 after:-translate-y-1/2 after:left-0 after:w-[7px] after:h-[7px] after:bg-International-Orange after:rounded-full before:absolute before:top-1/2 before:-translate-y-1/2 before:right-0 before:w-[7px] before:h-[7px] before:bg-International-Orange before:rounded-full mb-[31px]"></p>
              </div>
              <div id="default-tab-content">
                <div
                  className="hidden"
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
                    meta-services.Proactively fabricate one-to-one materials
                    effective e-business. Completely synergize scalable
                    e-commerce rather than high standards in e-services.
                    Assertively iterate resource maximizing products
                    leading-edge intellectual capitaligh standards in
                    e-services.
                  </p>
                </div>
                <div
                  className="hidden"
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
                    meta-services.Proactively fabricate one-to-one materials
                    effective e-business. Completely synergize scalable
                    e-commerce rather than high standards in e-services.
                    Assertively iterate resource maximizing products
                    leading-edge intellectual capitaligh standards in
                    e-services.
                  </p>
                </div>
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
