import React from "react";
import BannerSlider1 from "../components/banner/BannerSlider1";
import ContactForm from "../components/common/ContactForm";
import CountingPart from "../components/common/CountingPart";
import CustomerFeedback from "../components/common/CustomerFeedback";
import FoodPlaySection from "../components/common/FoodPlaySection";
import Gallery from "../components/common/Gallery";
import MeetOurExclusive from "../components/common/MeetOurExclusive";
import NewsBlog from "../components/common/NewsBlog";
import Newsletter from "../components/common/Newsletter";
import OurProducts from "../components/common/OurProducts";
import SectionGap from "../components/common/SectionGap";
import ServicesWeOffer from "../components/common/ServicesWeOffer";
import Tagline from "../components/common/Tagline";
import TheBestFood from "../components/common/TheBestFood";
import UpcommingEvents from "../components/common/UpcommingEvents";
import { newsBlogData } from "../components/data/newsBlogData";

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <BannerSlider1 />

      {/* Gallery Section */}
      <Gallery />

      {/* Events Section */}
      <UpcommingEvents />

      {/* Tagline Section */}
      <Tagline />

      {/* Services We Offer Section */}
      <ServicesWeOffer />

      {/* What Our Clients Say Section */}
      <CustomerFeedback />

      {/* Our Products Section */}
      <OurProducts />

      {/* Subscribe to Newsletter Section */}
      <Newsletter />

      {/* Contact Us Section */}
      <ContactForm />
    </>
  );
};

export default Home;
