import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import Layouts from '../components/layouts/Layouts';
import AboutUs from '../pages/AboutUs';
import Blog from '../pages/Blog';
import BlogDetails from '../pages/BlogDetails';
import BlogGrid from '../pages/BlogGrid';
import ChefDetails from '../pages/ChefDetails';
import ContactUs from '../pages/ContactUs';
import Faq from '../pages/Faq';
import Home from '../pages/Home';
import HomeThree from '../pages/HomeThree';
import HomeTwo from '../pages/HomeTwo';
import MeetTheChef from '../pages/MeetTheChef';
import OurMenu from '../pages/OurMenu';
import Reservation from '../pages/Reservation';
import Shop from '../pages/Shop';
import ShopDetails from '../pages/ShopDetails';

const Router = createBrowserRouter([
    {
      path: "/",
      element: <Layouts/>,
      children:[
        {
            path: "/",
            element: <Home/>
        },
        {
            path: "home-2",
            element: <HomeTwo/>
        },
        {
            path: "home-3",
            element: <HomeThree/>
        },
        {
            path: "about-us",
            element: <AboutUs/>
        },
        {
            path: "our-menu",
            element: <OurMenu/>
        },
        {
            path: "reservation",
            element: <Reservation/>
        },
        {
            path: "meet-the-chef",
            element: <MeetTheChef/>
        },
        {
            path: "blog-standard",
            element: <Blog/>
        },
        {
            path: "blog-grid",
            element: <BlogGrid/>
        },
        {
            path: "blog-details",
            element: <BlogDetails/>
        },
        {
            path: "contact-us",
            element: <ContactUs/>
        },
        {
            path: "shop-pages",
            element: <Shop/>
        },
        {
            path: "shop-details",
            element: <ShopDetails/>
        },
        {
            path: "the-chef-single",
            element: <ChefDetails/>
        },
        {
            path: "faq",
            element: <Faq/>
        },
      ]
    },
  ]);

export default Router;