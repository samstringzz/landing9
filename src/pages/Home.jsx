import React from "react";
import BannerSlider1 from "../components/banner/BannerSlider1";
import BestFoodMenu from "../components/common/BestFoodMenu";
import ContactForm from "../components/common/ContactForm";
import CountingPart from "../components/common/CountingPart";
import CustomerFeedback from "../components/common/CustomerFeedback";
import FoodPlaySection from "../components/common/FoodPlaySection";
import MeetOurExclusive from "../components/common/MeetOurExclusive";
import NewsBlog from "../components/common/NewsBlog";
import OurResturent from "../components/common/OurResturent";
import SectionGap from "../components/common/SectionGap";
import TheBestFood from "../components/common/TheBestFood";
import { newsBlogData } from "../components/data/newsBlogData";

const Home = () => {
  return (
    <>
      {/* banner slider */}
      <BannerSlider1 />

      {/* <!-- section gap --> */}
      <SectionGap />
      {/* <!-- section gap --> */}

      {/* our-restaurant */}
      <OurResturent />
      {/* our-restaurant */}

      {/* food-play-section */}
      <FoodPlaySection />
      {/* food-play-section */}

      {/* <!-- section gap --> */}
      <SectionGap />
      {/* <!-- section gap --> */}

      {/* Best food menu */}
      <BestFoodMenu />
      {/* Best food menu */}

      {/* counting-part */}
      <CountingPart />
      {/* counting-part */}

      {/* <!-- section gap --> */}
      <SectionGap />
      {/* <!-- section gap --> */}

      {/* meet our exclusive */}
      <MeetOurExclusive />
      {/* meet our exclusive */}

      {/* the-best-food */}
      <TheBestFood />
      {/* the-best-food */}

      {/* ContactForm */}
      <ContactForm />
      {/* ContactForm */}

      {/* customer-feedback */}
      <CustomerFeedback />
      {/* customer-feedback */}

      {/* news and blogs */}
      <NewsBlog data={newsBlogData}/>
      {/* news and blogs */}
    </>
  );
};

export default Home;
