import React from "react";

export default function ProductCard({ product, addToCart }) {
  return (
    <div className="bg-white shadow-md rounded-xl overflow-hidden flex flex-col">
      <img
        src={product.image}
        alt={product.title}
        className="h-48 w-full object-contain p-4"
      />
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-semibold text-sm mb-1 line-clamp-2">{product.title}</h3>
        <p className="text-gray-600 text-xs flex-grow">{product.category}</p>
        <div className="flex justify-between items-center mt-3">
          <span className="font-bold text-gray-900">₹{product.price}</span>
          <button
            onClick={() => addToCart(product)}
            className="px-3 py-1 border rounded-lg text-sm hover:bg-gray-100"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
