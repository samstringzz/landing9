import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import ScrollToTop from "../common/ScrollToTop";
import Footer from "../footer/Footer";
import Header1 from "../header/Header1";
import Header2 from "../header/Header2";
import Header3 from "../header/Header3";
import TopHeader from "../header/TopHeader";

const Layouts = () => {
  const location = useLocation();
  const page = location.pathname;

  return (
    <div className="bg-Deep-Teal">
      <ScrollToTop>
        {page !== "/home-2" && <TopHeader />}
        {page !== "/home-2" && page !== "/home-3" && <Header1 />}
        {page === "/home-2" && <Header2 />}
        {page === "/home-3" && <Header3 />}
        <Outlet />
        <Footer />
      </ScrollToTop>
    </div>
  );
};

export default Layouts;
