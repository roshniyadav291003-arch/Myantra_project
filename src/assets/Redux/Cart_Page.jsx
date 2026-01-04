import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, increaseQty, decreaseQty } from "../Redux/Slice";

function CartPage() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Your Bag</h2>

      {cartItems.length === 0 ? (
        <p>Your bag is empty.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="border p-4 flex items-center gap-4 rounded-lg"
            >
              {/* IMAGE */}
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover"
              />

              {/* DETAILS */}
              <div className="flex-1">
                <h3 className="font-semibold">{item.name}</h3>
                <p>₹{item.price}</p>

                {/* QUANTITY BUTTONS */}
                <div className="flex items-center gap-3 mt-2">
                  <button
                    onClick={() => dispatch(decreaseQty(item.id))}
                    className="bg-gray-300 px-2 rounded text-lg"
                  >
                    -
                  </button>

                  <p className="font-semibold">{item.qty}</p>

                  <button
                    onClick={() => dispatch(increaseQty(item.id))}
                    className="bg-gray-300 px-2 rounded text-lg"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* DELETE BUTTON */}
              <button
                onClick={() => dispatch(removeFromCart(item.id))}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CartPage;
