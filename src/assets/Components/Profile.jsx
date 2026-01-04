import React, { useState } from "react";
import { useNavigate } from "react-router";
// import Slider01 from "../Images/Slider01.png"

function ProfilePage() {
  // const [HoverProfile, setHoverProfile] = useState(null);
  const navigate = useNavigate();
  return (
    <div className="w-60 mx-auto  p-4 border rounded-xl shadow-sm bg-white h-72 mr-6 mt-1">
      <div className="space-y-2 text-gray-700 text-sm">
        <h6 className="text-base font-bold text-gray-900">Welcome</h6>
        <p className="text-xs text-gray-500">
          To access your account and manage orders
        </p>

        <input
          type="text"
          placeholder="Login / Signup"
          className="border border-pink-600 text-xs text-center w-full py-2 rounded-md  text-black"
          onClick={() => navigate("/login")}
        />
      </div>
      <div>
        <ul className="text-xs  text-grey-300 space-y-1 top-2 hover:text-black cursor-pointer ">
          <li className="text-xs">Orders</li>
          <li>Wishlist</li>
          <li>Gift Cards</li>
          <li>Contact Us</li>
          <li>Myntra InsiderNew</li>
          <li>Myntra Credit</li>
          <li>Saved Address</li>
          <li>Myantra Coupons</li>
        </ul>
      </div>
    </div>
  );
}

export default ProfilePage;
