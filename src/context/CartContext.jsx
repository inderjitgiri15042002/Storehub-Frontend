import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { user, loading } = useAuth();

  const [cartItems, setCartItems] = useState([]);
  const [addingProductId, setAddingProductId] = useState(null);
  const [error, setError] = useState("");

  // Fetch cart items from database
  const fetchCartItems = async () => {
    try {
      setError("");

      const res = await api.get("/cart");

      setCartItems(res.data.cart.items || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to fetch cart");
    }
  };

  // Add product to cart
  const addCartItems = async (productId, quantity = 1) => {
    try {
      setAddingProductId(productId);

      const res = await api.post("/cart", {
        productId,
        quantity,
      });

      setCartItems(res.data.cart.items || []);

      return res.data;
    } catch (err) {
      throw err;
    } finally {
      setAddingProductId(null);
    }
  };

  // Update cart quantity
  const updateCartQuantity = async (productId, quantity) => {
    try {
      const res = await api.put(`/cart/${productId}`, {
        quantity,
      });

      setCartItems(res.data.cart.items || []);

      return res.data;
    } catch (err) {
      throw err;
    }
  };

  // Remove product from cart
  const removeCartItem = async (productId) => {
    try {
      console.log("Removing product:", productId);

      const res = await api.delete(`/cart/${productId}`);

      setCartItems(res.data.cart.items || []);

      return res.data;
    } catch (err) {
      console.error("Remove cart error:", err);
      throw err;
    }
  };

  // Fetch cart after authentication is checked
  useEffect(() => {
    if (loading) return;

    if (user) {
      fetchCartItems();
    } else {
      setCartItems([]);
    }
  }, [user, loading]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        setCartItems,
        addCartItems,
        updateCartQuantity,
        removeCartItem,
        addingProductId,
        error,
        fetchCartItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
