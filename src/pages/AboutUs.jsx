import React from "react";
import heroBg from "../assets/images/About-Us/hero-bg.png";
import SubPageBanner from "../components/banner/SubPageBanner";
import CountingPart from "../components/common/CountingPart";
import CustomerFeedback from "../components/common/CustomerFeedback";
import FoodPlaySection from "../components/common/FoodPlaySection";
import MarqueeSlider from "../components/common/MarqueeSlider";
import MeetOurExclusive from "../components/common/MeetOurExclusive";
import OurResturent from "../components/common/OurResturent";
import SectionGap from "../components/common/SectionGap";
import TheBestFood from "../components/common/TheBestFood";
import Header1 from "../components/header/Header1";

const AboutUs = () => {
  return (
    <>
    <Header1/>
      {/* banner */}
      <SubPageBanner heroBg={heroBg} />
      {/* banner */}

      {/* our resturent */}
      <OurResturent/>
      {/* our resturent */}

       {/* food-play-section */}
       <FoodPlaySection />
      {/* food-play-section */}

      {/* the-best-food */}
      <TheBestFood/>
      {/* the-best-food */}

       {/* counting-part */}
       <CountingPart />
      {/* counting-part */}

       {/* <!-- section gap --> */}
       <SectionGap />
      {/* <!-- section gap --> */}

      {/* meet our exclusive */}
      <MeetOurExclusive />
      {/* meet our exclusive */}

      {/* customer-feedback */}
      <CustomerFeedback />
      {/* customer-feedback */}

      {/* MarqueeSlider */}
      <MarqueeSlider/>
      {/* MarqueeSlider */}
    </>
  );
};

export default AboutUs;
