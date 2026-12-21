import { createContext, useContext, useState } from "react";
import api from "../api/axios";

const ProductContext = createContext(null);

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function fetchProducts() {
    try {
      setLoading(true);
      setError(null);

      const res = await api.get("/products");

      setProducts(res.data.products);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to fetch products");
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <ProductContext.Provider
      value={{ products, fetchProducts, loading, error }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  return useContext(ProductContext);
};
