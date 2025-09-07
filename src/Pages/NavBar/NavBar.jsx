import React from "react";

export default function Navbar({ cartCount, openCart }) {
  return (
    <nav className="bg-gray-900 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">🛒 MyShop</h1>
      <button
        onClick={openCart}
        className="bg-white text-gray-900 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200"
      >
        Cart ({cartCount})
      </button>
    </nav>
  );
}
