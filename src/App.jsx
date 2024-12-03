import { useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import WOW from 'wow.js';
import "wow.js/css/libs/animate.css";
import "./App.css";
import Router from "./router/Router";

function App() {
  useEffect(() => {
    new WOW().init(); // Initializes the WOW.js animation
  }, []);
  return (
    <>
      <RouterProvider router={Router} />
    </>
  );
}

export default App;
