import { createContext, useContext, useState } from "react";
import api from "../api/axios";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [addingProductId, setAddingProductId] = useState(null);
  const [error, setError] = useState("");

  async function addCartItems(productId, quantity = 1) {
    try {
      setAddingProductId(productId);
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
      setAddingProductId(null);
    }
  }

  return (
    <CartContext.Provider
      value={{
        cartItems,
        setCartItems,
        addCartItems,
        addingProductId,
        error,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
