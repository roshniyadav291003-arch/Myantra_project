import React from "react";
import { useState } from "react";
import { Navigate, useNavigate } from "react-router";

import CasualShirt from "../Images/CasualShirt.png";
import Sneaker from "../Images/Sneaker.png";
import Dress from "../Images/Dress.png";
import Cosmetics from "../Images/Cosmetics.png";
import DressMaterial from "../Images/DressMaterial.png";
import kidsdress from "../Images/kidsdress.png";
import GirlsShoes from "../Images/GirlsShoes.png";
import Saree from "../Images/Saree.png";
import sportsShoes from "../Images/Sportsshoes.png";
import Bottles from "../Images/Bottles.png";
import { useDispatch } from "react-redux";
import { addToCart } from "../Redux/Slice";
// import { Navigate } from "react-router";

function Body() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const products = [
    { id: 1, name: "Casual Shirt", price: 799, image: CasualShirt },
    { id: 2, name: "Sneakers", price: 1499, image: Sneaker },
    { id: 3, name: "Dress Material", price: 2499, image: DressMaterial },
    { id: 4, name: "Kids Dress", price: 1000, image: kidsdress },
    { id: 5, name: "Cosmetics", price: 499, image: Cosmetics },
    { id: 6, name: "Girls Shoes", price: 499, image: GirlsShoes },
    { id: 7, name: "Dress", price: 2499, image: Dress },
    { id: 8, name: "Saree", price: 5000, image: Saree },
    { id: 9, name: "Sportsshoes", price: 5000, image: sportsShoes },
    { id: 10, name: "Bottles", price: 200, image: Bottles },
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-start">Featured Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="border rounded-lg shadow-md p-4 flex flex-col items-center hover:shadow-xl transition-shadow duration-300 bg-purple-100"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-40 h-45 object-cover mb-4"
            />
            <h3 className="text-lg font-semibold mb-2 text-center">
              {product.name}
            </h3>
            <p className="text-gray-700 mb-4 text-center">₹{product.price}</p>

            <button
              onClick={() => {
                dispatch(addToCart(product)); // Add to cart
                navigate("/cart"); // Redirect to cart page
              }}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
            >
              Add to Bag
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Body;
