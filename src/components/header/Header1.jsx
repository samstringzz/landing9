import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import logo from "./../../assets/images/logo.png";

const Header1 = () => {
  // State to manage dropdowns
  const [openHome, setOpenHome] = useState(false);
  const [openPages, setOpenPages] = useState(false);
  const [openShop, setOpenShop] = useState(false);
  const [scrollPosition, setPosition] = useState({ scrollY: 0 });

  // Refs to detect outside clicks
  const homeRef = useRef(null);
  const pagesRef = useRef(null);
  const shopRef = useRef(null);

  // Functions to toggle each dropdown
  const toggleHomeDropdown = () => {
    setOpenHome(!openHome);
    setOpenPages(false); // Close other dropdowns
    setOpenShop(false);
  };

  const togglePagesDropdown = () => {
    setOpenPages(!openPages);
    setOpenHome(false); // Close other dropdowns
    setOpenShop(false);
  };

  const toggleShopDropdown = () => {
    setOpenShop(!openShop);
    setOpenHome(false); // Close other dropdowns
    setOpenPages(false);
  };

   // Effect to handle outside clicks
   const handleClickOutside = (event) => {
     // Check if click was outside any of the dropdowns
     if (
       homeRef.current &&
       !homeRef.current.contains(event.target) &&
       pagesRef.current &&
       !pagesRef.current.contains(event.target) &&
       shopRef.current &&
       !shopRef.current.contains(event.target)
     ) {
       setOpenHome(false);
       setOpenPages(false);
       setOpenShop(false);
     }
   };

   useEffect(() => {

    document.addEventListener("click", handleClickOutside);

    // Cleanup the event listener on component unmount
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const updatePosition = () => {
      setPosition({ scrollY: window.scrollY });
    };
    window.addEventListener('scroll', updatePosition);
    updatePosition();
    return () => window.removeEventListener('scroll', updatePosition);
  }, []);


  return (
    <>
      <div className={`header w-full z-20 absolute pt-6 ${scrollPosition.scrollY > 300 && 'sticky'} home-1 `}>
        <div className="container">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12">
              <nav>
                <div className="flex items-center justify-between">
                  <div className="flex flex-1 w-full items-center justify-between">
                    <Link
                      to="/"
                      className="w-full md:max-w-[200px] lg:max-w-[215px] min-w-[215px]"
                    >
                      <img src={logo} className="h-8" alt="Logo" />
                    </Link>
                    <button
                      data-collapse-toggle="navbar-dropdown"
                      type="button"
                      className="inline-flex items-center p-2 ms-3 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden focus:outline-none focus:ring-2"
                      aria-controls="navbar-dropdown"
                      aria-expanded="false"
                    >
                      <span className="sr-only">Open main menu</span>
                      <svg
                        className="w-5 h-5"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="#fff"
                        viewBox="0 0 17 14"
                      >
                        <path
                          stroke="#fff"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M1 1h15M1 7h15M1 13h15"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header1;
