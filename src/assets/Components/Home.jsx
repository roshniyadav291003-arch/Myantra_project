import React, { useState } from "react";

import Slider01 from "../Navbar/Slider01.png";

// import ProductGrid from "./Product_grid.jsx";
// import Hero_Section from "./Hero_Section.jsx";
import Hero_Section from "../Images/Hero_Section.png";
import Footer from "./Footer.jsx";
import Body from "./Body.jsx";
import { Carousel} from 'react-responsive-carousel'
import "react-responsive-carousel/lib/styles/carousel.min.css";
import Hero_section02 from '../Images/Hero_section02.png'
import Hero_section03 from "../Images/Hero_section03.png"
import Hero_section04 from "../Images/Hero_section04.png"

function Home() {
  

  return (
    <div>
      {/* ✔ Slider only on HOME page */}
      <div className="mt-4">
        <img src={Slider01} alt="Slider Banner" className="w-full" />
      </div>
   

   <div className="mt-4 w-full max-w-6xl mx-auto rounded-lg overflow-hidden shadow-md">
    <Carousel
          autoPlay={true}
          infiniteLoop
          showThumbs={false}
          showStatus={false}
          interval={2000}
           showIndicators={true   }
           stopOnHover={false}
  // showIndicators={true}
        >


          
          <div>
            <img src={Hero_section02} alt="Slide 2" className="w-full h-full object-cover" />
          </div>

          

          <div>
            <img src={Hero_section03} alt="Slide 3" className="w-full h-full object-cover" />
          </div>
          <div>
            <img src={Hero_section04} alt="slide4" className="w-full h-full object-cover" />
          </div>
          <div>
            <img    src={Hero_Section} alt="Slide 1" className="w-full h-full object-cover mx-3" />
          </div>
        </Carousel>
   </div>
   

      <Body />

      <Footer />
    </div>
  );
}

export default Home;
