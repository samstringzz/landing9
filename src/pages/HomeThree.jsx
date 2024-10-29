import React from "react";
import BannerSlider2 from "../components/banner/BannerSlider2";
import BestBurger from "../components/common/BestBurger";
import BestFoodMenu2 from "../components/common/BestFoodMenu2";
import ContactForm from "../components/common/ContactForm2";
import MeetOurExclusive from "../components/common/MeetOurExclusive";
import OurResturent2 from "../components/common/OurResturent2";
import SectionGap from "../components/common/SectionGap";
import Testimonials from "../components/common/Testimonials";
import TheBestFood2 from "../components/common/TheBestFood2";
import NewsBlog3 from "../components/common/NewsBlog3";

const HomeThree = () => {
  return (
    <>
      {/* banne slider */}
      <BannerSlider2 />
      {/* banne slider */}

      {/* our resturent */}
      <OurResturent2 />
      {/* our resturent */}

      {/* best-burger */}
      <BestBurger/>
      {/* best-burger */}

      {/* <!-- section gap --> */}
      <SectionGap />
      {/* <!-- section gap --> */}

      {/* best food */}
      <BestFoodMenu2/>
      {/* best food */}

      {/* meet-our-exclusive */}
      <MeetOurExclusive/>
      {/* meet-our-exclusive */}

      {/* the-best-food */}
      <TheBestFood2/>
      {/* the-best-food */}

      {/* contact form */}
      <ContactForm/>
      {/* contact form */}

      {/* testimonial */}
      <Testimonials/>
      {/* testimonial */}

      {/* news & blog */}
      <NewsBlog3 />
      {/* news & blog */}
    </>
  );
};

export default HomeThree;
