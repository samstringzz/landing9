import React from "react";

const ServicesWeOffer = () => {
  const services = [
    {
      id: 1,
      price: "₦150 /SESSION",
      title: "Photography",
      description: "Professional photography services for personal branding and business needs."
    },
    {
      id: 2,
      price: "₦400 /PROJECT",
      title: "Brand Strategy",
      description: "Comprehensive brand development and strategic planning for entrepreneurs."
    },
    {
      id: 3,
      price: "₦250 /MONTH",
      title: "Social Media Marketing",
      description: "Expert social media management and content strategy for maximum engagement."
    }
  ];

  return (
    <>
      <div className="services-we-offer py-[70px] md:py-[140px] bg-Deep-Teal overflow-hidden fade-in">
        <div className="container">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 text-center mb-10 md:mb-[70px]">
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
                SERVICES WE OFFER
              </h2>
              <h1 className="title font-plus-jakarta-sans font-semibold text-white split-collab">
                What We Do Best
              </h1>
              <p className="font-jost font-normal text-[16px] leading-[28px] text-white mt-4 max-w-2xl mx-auto">
                We provide comprehensive dining solutions tailored to meet all your culinary needs and preferences.
              </p>
            </div>
            <div className="col-span-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                {services.map((service, index) => (
                  <div
                    key={service.id}
                    className="service-card bg-white p-6 md:p-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 group wow bounceInUp"
                    data-wow-duration="1s"
                    data-wow-delay={`${index * 0.1}s`}
                  >
                    <div className="text-green-600 font-plus-jakarta-sans font-semibold text-lg mb-4">
                      {service.price}
                    </div>
                    <h3 className="font-plus-jakarta-sans font-bold text-black text-xl md:text-2xl leading-[30px] mb-4">
                      {service.title}
                    </h3>
                    <p className="font-jost font-normal text-[16px] leading-[26px] text-gray-600 mb-6">
                      {service.description}
                    </p>
                    <button className="text-red-500 font-plus-jakarta-sans font-semibold text-base hover:text-red-600 transition-colors duration-300">
                      Learn More
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ServicesWeOffer;
