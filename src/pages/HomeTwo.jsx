import React from "react";
import StaticBanner from "../components/banner/StaticBanner";
import BestPizzaMenu from "../components/common/BestPizzaMenu";
import CustomerFeedback2 from "../components/common/CustomerFeedback2";
import Faq from "../components/common/Faq";
import FastestDelivery from "../components/common/FastestDelivery";
import FreshPizzion from "../components/common/FreshPizzion";
import ItalianPizza from "../components/common/ItalianPizza";
import NewsBlog2 from "../components/common/NewsBlog2";
import SectionGap from "../components/common/SectionGap";
import UpcommingEvents from "../components/common/UpcommingEvents";
import { blogPosts } from "../components/data/blogPosts";

const HomeTwo = () => {
  return (
    <>
      {/* <!-- banner --> */}
      <StaticBanner />
      {/* <!-- banner --> */}

      {/* ItalianPizza */}
      <ItalianPizza />
      {/* ItalianPizza */}

      {/* fresh-pizzion */}
      <FreshPizzion />
      {/* fresh-pizzion */}

      {/* fastest delivery */}
      <FastestDelivery />
      {/* fastest delivery */}

      {/* best-pizza-menu */}
      <BestPizzaMenu />
      {/* best-pizza-menu */}

      {/* upcomming-events */}
      <UpcommingEvents />
      {/* upcomming-events */}

      {/* <!-- section gap --> */}
      <SectionGap />
      {/* <!-- section gap --> */}

      {/* faq */}
      <Faq />
      {/* faq */}

      {/* customer feedback */}
      <CustomerFeedback2 />
      {/* customer feedback */}

      {/* news & blog */}
      <NewsBlog2 data={blogPosts}/>
      {/* news & blog */}
    </>
  );
};

export default HomeTwo;
