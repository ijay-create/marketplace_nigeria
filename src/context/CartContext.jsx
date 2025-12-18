import React, { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [lastAdded, setLastAdded] = useState(null); // last added product for popup
  const [showPopup, setShowPopup] = useState(false); // popup visibility

  // Add product to cart
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      if (existing) {
        // If already in cart, increase quantity
        return prev.map((p) =>
          p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });

    // Show popup
    setLastAdded(product);
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 2500);

    console.log("Added to cart:", product);
  };

  // Remove product from cart
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
  };

  // Increase product quantity
  const increaseQuantity = (id) => {
    setCart((prev) =>
      prev.map((p) => (p.id === id ? { ...p, quantity: p.quantity + 1 } : p))
    );
  };

  // Decrease product quantity
  const decreaseQuantity = (id) => {
    setCart((prev) =>
      prev
        .map((p) =>
          p.id === id ? { ...p, quantity: p.quantity - 1 } : p
        )
        .filter((p) => p.quantity > 0) // remove if quantity becomes 0
    );
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        lastAdded,
        showPopup,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
