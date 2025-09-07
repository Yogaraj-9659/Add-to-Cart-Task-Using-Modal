import React, { useEffect, useState } from "react";
import Navbar from "../NavBar/NavBar";
import ProductCard from "../ProductCard/ProductCard";
import CartModal from "../CartModel/CartModel";
import toast, { Toaster } from "react-hot-toast";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Fetch products
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  // Add to cart
  const addToCart = (product) => {
    const exists = cart.find((item) => item.id === product.id);
    if (exists) {
      toast.error("Item already added to the cart", {
        duration: 2000,
      });
    } else {
      setCart([...cart, product]);
      toast.success("Item added to cart ✅", {
        duration: 2000,
      });
    }
  };

  // Remove from cart
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
    toast("Item removed ❌", {
      icon: "🗑️",
    });
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <Navbar cartCount={cart.length} openCart={() => setIsCartOpen(true)} />

      {/* Toast container */}
      <Toaster position="top-right" />

      {/* Products */}
      <main className="p-6">
        <h2 className="text-xl font-bold mb-4">Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} addToCart={addToCart} />
          ))}
        </div>
      </main>

      {/* Cart Modal */}
      <CartModal
        isOpen={isCartOpen}
        cartItems={cart}
        removeFromCart={removeFromCart}
        closeCart={() => setIsCartOpen(false)}
      />
    </div>
  );
}
