// src/components/Footer.jsx
import React from "react";
import footer from "../Images/Footer-Page.png";
import FooterLogo from "../Images/FooterLogo.png";
import FooterMain from "../Images/FooterMain.png";
// import FooterDown from './FooterDown.png'
// import FooterDown02 from './FooterDown02.png'
// import Footer04 from './Footer04.png'
// import CurrentFooter  from './CurrentFooter.png'

 
function Footer() {
  return (
    <footer>
      <div className="px-15">
        <img src={footer} alt="fgtgfgtrf" bggff />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 border-0 px-35">
        {/* Column 1 */}
        <div className="">
          <h6 className="font-bold text-black mb-3 text-xs space-y-1">
            Online Shopping
          </h6>
          <ul className="space-y-1 text-gray-600  text-[10px] ">
            <li>Men</li>
            <li>Women</li>
            <li>Kids</li>
            <li>Home</li>
            <li>Beauty</li>
            <li>Genz</li>
            <li>Studio</li>
            <li>Gift Cards</li>
            <li>Myantra Imager</li>
          </ul>
        </div>

        {/* Column 2 */}
        <div>
          <h6 className="font-bold text-black mb-3 text-xs space-y-1">
            Customer Policies
          </h6>
          <ul className="space-y-1 text-gray-600 text-[10px]">
            <li>Contact Us</li>
            <li>FAQ</li>
            <li>T&C</li>
            <li>Terms Of Use</li>
            <li>Track Order</li>
            <li>Shipping</li>
            <li>Cancellation</li>
            <li>Returns</li>
            <li>Private Policy</li>
            <li>Grievance Redressal</li>
            <li>Food Safety</li>
            <li>Connect App</li>
          </ul>
        </div>

        <div>
          <img className="mr-4" src={FooterLogo} alt="freg" />
          <img src={FooterMain} alt="fdfdf" />
        </div>
      </div>

      <div className="text-xs  space-y-2 px-35">
        <h6 className="font-bold">Popular Searches</h6>
        <div className="space-x-3 text-[10px] text-gray-600">
          Sherwani|Track Pants |Blazers| Sweaters For Men| Men Wedding Dresses|
          Kurta Pajama |Raincoats| Shorts |Trousers| Waistcoat| Inner Wear|
          Nightwear |Jeans Shirts |Jogger |Jeans |Men Suits |T-Shirts
          |Sweatshirts |Jackets| For Men Tracksuits |Ripped Jeans| Ethnic Wear
          |Hoodies| Raksha Bandhan| Gifts |Watches Shoes |Belts |Swimwear|
          Dhotis| Boxers| Vests |Thermals| Socks| Shrugs |Bracelets Rings|
          Sunglasses| Headphones Wallets| Helmets Caps |Mufflers Gloves| Ties
          Cufflinks| Men| Sandals |Floaters |Flip Flops |Trunks |Bags
        </div>
      </div>
      <div className="flex flex-row justify-between text-xs text-black my-6 px-35">
        <h6 className="font-bold my-6">
          In case of any concern,{" "}
          <span className="text-blue-600  my-6 ">Contact Us</span>
        </h6>
        <h6  className="font-bold my-6">© 2025 www.myntra.com. All rights reserved.</h6>
        <h6  className="font-bold my-6">A Flipkart company</h6>
      </div>
 
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5  px-35">
        <h6  className=" font-bold text-black mb-3 text-xs space-y-1">
          <span> Registered Office Address <br />
            </span>  
        <h6 className=" space-y-3 text-[10px] text-gray-600">
          Buildings Alyssa, Begonia and Clover situated in Embassy Tech Village,
          Outer Ring Road, Devarabeesanahalli Village, Varthur Hobli, Bengaluru
          – 560103, India
          </h6>
      </h6>
        <h6 className="mr-4  text-[10px]  font-semibold  text-grey  ml-55 text-xs my-3">CIN: U72300KA2007PTC041799 <br /> 
          Telephone: +91-80-61561999</h6>
      </div>

      
    </footer>
  );
}

export default Footer;
