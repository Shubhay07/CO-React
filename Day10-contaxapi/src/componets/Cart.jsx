import React from "react";
import { Trash2, Plus, Minus } from "lucide-react";

const Cart = ({ cartItems }) => {
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price,
    0
  );

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold mb-8">🛒 Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-[70vh]">
          <h2 className="text-3xl font-semibold text-gray-600">
            Your Cart is Empty
          </h2>
          <p className="text-gray-500 mt-2">
            Add some products to your cart.
          </p>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Side */}
          <div className="lg:col-span-2 space-y-5">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-md p-5 flex gap-5"
              >
                {/* Image */}
                <div className="w-36 h-36 bg-gray-100 rounded-lg flex justify-center items-center p-3">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full object-contain"
                  />
                </div>

                {/* Details */}
                <div className="flex-1">
                  <h2 className="text-xl font-semibold line-clamp-2">
                    {item.title}
                  </h2>

                  <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                    {item.description}
                  </p>

                  <div className="flex items-center gap-2 mt-3">
                    ⭐ {item.rating.rate}
                    <span className="text-gray-500">
                      ({item.rating.count})
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold mt-4">
                    ${item.price}
                  </h3>
                </div>

                {/* Buttons */}
                <div className="flex flex-col justify-between">
                  <button className="text-red-500 hover:text-red-700">
                    <Trash2 />
                  </button>

                  <div className="flex items-center gap-3 border rounded-lg px-3 py-2">
                    <Minus size={18} />
                    <span>1</span>
                    <Plus size={18} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Side */}
          <div className="bg-white rounded-xl shadow-md p-6 h-fit sticky top-5">
            <h2 className="text-2xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between mb-3">
              <span>Items</span>
              <span>{cartItems.length}</span>
            </div>

            <div className="flex justify-between mb-3">
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <div className="border-t my-4"></div>

            <div className="flex justify-between text-2xl font-bold">
              <span>Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>

            <button className="w-full mt-6 bg-black text-white py-3 rounded-xl hover:bg-gray-800 transition">
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;