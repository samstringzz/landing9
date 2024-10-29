import React from "react";
import heroBg from "../assets/images/our-menu/hero-bg.png";
import SubPageBanner from "../components/banner/SubPageBanner";
import BestFoodMenu from "../components/common/BestFoodMenu";
import BestPizzaMenu from "../components/common/BestPizzaMenu";
import MarqueeSlider from "../components/common/MarqueeSlider";
import SectionGap from "../components/common/SectionGap";
import Header1 from "../components/header/Header1";

const OurMenu = () => {
  return (
    <>
      <Header1 />
      {/* banner */}
      <SubPageBanner heroBg={heroBg} />
      {/* banner */}
      {/* <!-- section gap --> */}
      <SectionGap />
      {/* <!-- section gap --> */}
      {/* Best food menu */}
      <BestFoodMenu />
      {/* Best food menu */}

      {/* Best pizza menu */}
      <BestPizzaMenu />
      {/* Best pizza menu */}

      {/* marquee slider */}
      <MarqueeSlider/>
      {/* marquee slider */}
    </>
  );
};

export default OurMenu;
