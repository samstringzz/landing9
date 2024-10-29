import { RouterProvider } from 'react-router-dom';
import './App.css';
import Router from './router/Router';
// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function App() {

  return (
    <>
     <RouterProvider router={Router} />
    </>
  )
}

export default App
