import React from "react";

const OurProducts = () => {
  const products = [
    {
      id: 1,
      name: "Sneakers",
      price: "₦49,000",
      rating: 4.5,
      image: "/src/assets/images/home-1/best-food-menu-1.png" // Using existing image as placeholder
    },
    {
      id: 2,
      name: "Wrist Watch",
      price: "₦19,000",
      rating: 4.5,
      image: "/src/assets/images/home-1/best-food-menu-2.png" // Using existing image as placeholder
    },
    {
      id: 3,
      name: "Green Handbag",
      price: "₦99,000",
      rating: 4.5,
      image: "/src/assets/images/home-1/meet-our-exclusive-1.png" // Using existing image as placeholder
    }
  ];

  return (
    <>
      <div className="our-products py-[70px] md:py-[140px] bg-gray-100 overflow-hidden fade-in">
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
                OUR PRODUCTS
              </h2>
              <h1 className="title font-plus-jakarta-sans font-semibold text-black split-collab">
                Featured Products
              </h1>
              <p className="font-jost font-normal text-[16px] leading-[28px] text-gray-600 mt-4 max-w-2xl mx-auto">
                Discover our curated collection of premium products designed to enhance your lifestyle
              </p>
            </div>
            <div className="col-span-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                {products.map((product, index) => (
                  <div
                    key={product.id}
                    className="product-card bg-blue-100 border border-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 group wow bounceInUp"
                    data-wow-duration="1s"
                    data-wow-delay={`${index * 0.1}s`}
                  >
                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex items-center">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M12 2L15.09 8.26L22 9L17 14.74L18.18 22L12 18.77L5.82 22L7 14.74L2 9L8.91 8.26L12 2Z"
                            fill="#FFD700"
                          />
                        </svg>
                      </div>
                      <span className="font-plus-jakarta-sans font-bold text-black text-lg">
                        {product.rating}
                      </span>
                    </div>

                    {/* Price */}
                    <div className="mb-4">
                      <span className="font-plus-jakarta-sans font-bold text-black text-2xl">
                        {product.price}
                      </span>
                    </div>

                    {/* Product Image */}
                    <div className="mb-6">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    </div>

                    {/* Product Name */}
                    <h3 className="font-plus-jakarta-sans font-bold text-black text-xl mb-6">
                      {product.name}
                    </h3>

                    {/* Buy Now Button */}
                    <button className="w-full bg-pink-500 hover:bg-pink-600 text-white font-plus-jakarta-sans font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105">
                      Buy Now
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

export default OurProducts;
