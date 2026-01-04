import { Link } from "react-router-dom";
import MyantraLogo from "./MyantraLogo.png";
import { IoIosSearch } from "react-icons/io";
import { CiHeart } from "react-icons/ci";
import { CgProfile } from "react-icons/cg";
import { BsBag } from "react-icons/bs";
import { useState } from "react";
import Men_Main_Page from "../Images/Men_Main_Page.png";
import Beauty_Page from "../Images/Beauty_Page.png";
import Women_PAg from "../Images/Women_PAg.png";
import Kids_Page from "../Images/Kids_Page.png";
import Studio_Page from "../Images/Studio_Page.png";
import Genz_Page from "../Images/Genz_Page.png";
import { useSelector } from "react-redux";

function Navbar() {
  const cartCount = useSelector((state) => state.cart.items.length);
  const [hoverImage, setHoverImage] = useState(null);

  return (
    <div className="w-full flex flex-col gap-1.5">
      <div className="border-b border-gray-200">
        <nav className="flex items-center justify-between px-6 py-4">
          
          {/* Logo */}
          <div className="mr-6">
            <img src={MyantraLogo} alt="Myntra Logo" className="h-10" />
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-6 text-gray-600 font-semibold">
            <Link to="/" className="hover:text-gray-900">Home</Link>

            <Link
              to="/Men"
              onMouseEnter={() => setHoverImage(Men_Main_Page)}
              onMouseLeave={() => setHoverImage(null)}
              className="hover:text-gray-900"
            >
              Men
            </Link>

            <Link
              to="/Women"
              onMouseEnter={() => setHoverImage(Women_PAg)}
              onMouseLeave={() => setHoverImage(null)}
              className="hover:text-gray-900"
            >
              Women
            </Link>

            <Link
              to="/Kids"
              onMouseEnter={() => setHoverImage(Kids_Page)}
              onMouseLeave={() => setHoverImage(null)}
              className="hover:text-gray-900"
            >
              Kids
            </Link>

            <Link
              to="/Beauty"
              onMouseEnter={() => setHoverImage(Beauty_Page)}
              onMouseLeave={() => setHoverImage(null)}
              className="hover:text-gray-900"
            >
              Beauty
            </Link>

            <Link
              to="/Genz"
              onMouseEnter={() => setHoverImage(Genz_Page)}
              onMouseLeave={() => setHoverImage(null)}
              className="hover:text-gray-900"
            >
              Genz
            </Link>

            <Link
              to="/Studio"
              onMouseEnter={() => setHoverImage(Studio_Page)}
              onMouseLeave={() => setHoverImage(null)}
              className="hover:text-gray-900"
            >
              Studio
            </Link>
          </div>

          {/* Search Bar */}
          <div className="flex items-center flex-1 max-w-xl mx-6 bg-gray-100 border border-gray-300 rounded-md px-3 py-2">
            <IoIosSearch className="text-gray-500 text-xl" />
            <input
              type="text"
              placeholder="Search for products, brands and more"
              className="ml-3 w-full bg-transparent focus:outline-none text-sm"
            />
          </div>

          {/* Profile, Wishlist, Bag */}
          <div className="flex items-center space-x-6">

            {/* Profile */}
            <Link to="/profile">
              <div className="flex flex-col items-center text-gray-600 hover:text-gray-900 cursor-pointer">
                <CgProfile />
                <span className="text-xs mt-1">Profile</span>
              </div>
            </Link>

            {/* Wishlist */}
            <div className="flex flex-col items-center text-gray-600 hover:text-gray-900 cursor-pointer">
              <CiHeart />
              <span className="text-xs mt-1">Wishlist</span>
            </div>

            {/* Bag (Cart) */}
            <Link
              to="/cart"
              className="flex flex-col items-center text-gray-600 hover:text-gray-900 cursor-pointer relative"
            >
              <BsBag className="text-2xl" />

              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] px-1 rounded-full">
                  {cartCount}
                </span>
              )}

              <span className="text-xs mt-1">Bag</span>
            </Link>
          </div>
        </nav>
      </div>

      {/* Hover Image Preview */}
      {hoverImage && (
        <div className="w-full bg-white">
          <div className="w-[800px] h-full px-6">
            <img src={hoverImage} alt="Preview" className="object-cover px-15" />
          </div>
        </div>
      )}
    </div>
  );
}

export default Navbar;
