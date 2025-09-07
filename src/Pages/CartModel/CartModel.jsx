import React from "react";

export default function CartModal({ isOpen, cartItems, removeFromCart, closeCart }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-white rounded-xl w-11/12 md:w-1/2 p-6 shadow-lg relative">
                <button
                    onClick={closeCart}
                    className="absolute top-2 right-2 text-gray-600 hover:text-black"
                >
                    ✖
                </button>
                <h2 className="text-lg font-semibold mb-4">Your Cart ({cartItems.length} items)</h2>

                {cartItems.length === 0 ? (
                    <p className="text-gray-600">Your cart is empty.</p>
                ) : (
                    <ul className="space-y-4 max-h-80 overflow-y-auto">
                        {cartItems.map((item) => (
                            <li
                                key={item.id}
                                className="flex items-center justify-between bg-gray-50 p-3 rounded-lg"
                            >
                                <div className="flex items-center space-x-4">
                                    <img src={item.image} alt={item.title} className="h-12 w-12 object-contain" />
                                    <div>
                                        <p className="text-sm font-medium">{item.title}</p>
                                        <p className="text-xs text-gray-600">₹{item.price}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 text-sm"
                                >
                                    Remove
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}
