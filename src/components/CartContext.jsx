
import React, { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const stored = localStorage.getItem("cart");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (item) => {
    const exists = cartItems.find(
      (cart) =>
        String(cart.id) === String(item.id) &&
        cart.type === item.type
    );

    if (!exists) {
      setCartItems((prev) => [...prev, item]);
    }
  };

  const removeFromCart = (id, type) => {
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          !(
            String(item.id) === String(id) &&
            item.type === type
          )
      )
    );
  };

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart }}
    >
      {children}
    </CartContext.Provider>
  );
};
