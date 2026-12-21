import { createContext, useContext, useState } from "react";
import api from "../api/axios";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Add product to cart
  async function addCartItems(productId, quantity = 1) {
    try {
      setLoading(true);
      setError("");

      const res = await api.post("/cart", {
        productId,
        quantity,
      });

      setCartItems(res.data.cart.items);
      return res.data;
    } catch (err) {
      setError(err.response?.data?.message || "Unable to add product");
      throw err;
    } finally {
      setLoading(false);
    }
  }

  return (
    <CartContext.Provider
      value={{
        cartItems,
        setCartItems,
        addCartItems,
        loading,
        error,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
