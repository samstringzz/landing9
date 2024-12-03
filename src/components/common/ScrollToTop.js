import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = ({ children }) => {
  const location = useLocation();
  const reload = location.pathname;
  const userAgent = navigator.userAgent;
  const element = document.querySelector("body");

  useEffect(() => {
    if (userAgent.includes("Firefox")) {
      element.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } else {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
      });
    }
  }, [reload]);

  return children || null;
};

export default ScrollToTop;
