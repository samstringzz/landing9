import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Gallery = () => {
  const galleryImages = [
    {
      id: 1,
      src: "/src/assets/images/home-1/best-food-menu-1.png",
      alt: "Gallery Image 1",
      title: "Delicious Food"
    },
    {
      id: 2,
      src: "/src/assets/images/home-1/best-food-menu-2.png", 
      alt: "Gallery Image 2",
      title: "Fresh Ingredients"
    },
    {
      id: 3,
      src: "/src/assets/images/home-1/meet-our-exclusive-1.png",
      alt: "Gallery Image 3", 
      title: "Chef Special"
    },
    {
      id: 4,
      src: "/src/assets/images/home-1/meet-our-exclusive-2.png",
      alt: "Gallery Image 4",
      title: "Restaurant Interior"
    },
    {
      id: 5,
      src: "/src/assets/images/home-2/upcoming-events.png",
      alt: "Gallery Image 5",
      title: "Special Events"
    },
    {
      id: 6,
      src: "/src/assets/images/About-Us/our-resturent.png",
      alt: "Gallery Image 6",
      title: "Our Restaurant"
    }
  ];

  return (
    <>
      <div className="gallery py-[70px] md:py-[140px] bg-Deep-Teal overflow-hidden fade-in">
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
                GALLERY
              </h2>
              <h1 className="title font-plus-jakarta-sans font-semibold text-white split-collab">
                Our Restaurant Gallery
              </h1>
              <p className="font-jost font-normal text-[16px] leading-[28px] text-white mt-4">
                Experience the beauty and ambiance of our restaurant through our gallery
              </p>
            </div>
            <div className="col-span-12">
              <Swiper
                modules={[Autoplay, Navigation, Pagination]}
                slidesPerView={1}
                spaceBetween={20}
                loop={true}
                autoplay={{
                  delay: 3000,
                  disableOnInteraction: false
                }}
                navigation
                pagination={{ clickable: true }}
                breakpoints={{
                  640: {
                    slidesPerView: 2,
                    spaceBetween: 20
                  },
                  768: {
                    slidesPerView: 3,
                    spaceBetween: 30
                  },
                  1024: {
                    slidesPerView: 4,
                    spaceBetween: 30
                  }
                }}
                className="gallery-swiper"
              >
                {galleryImages.map((image) => (
                  <SwiperSlide key={image.id}>
                    <div className="gallery-item group relative overflow-hidden rounded-lg">
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-[250px] object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
                          <h3 className="text-white font-plus-jakarta-sans font-semibold text-lg mb-2">
                            {image.title}
                          </h3>
                          <div className="w-12 h-12 bg-International-Orange rounded-full flex items-center justify-center mx-auto">
                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M21 21L16.514 16.506L21 21ZM19 10.5C19 15.194 15.194 19 10.5 19C5.806 19 2 15.194 2 10.5C2 5.806 5.806 2 10.5 2C15.194 2 19 5.806 19 10.5Z"
                                stroke="white"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Gallery;
