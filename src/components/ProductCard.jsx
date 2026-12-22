import React from "react";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";

const ProductCard = ({ product }) => {
  const { addCartItems, addingProductId } = useCart();

  const isAdding = addingProductId === product._id;

  const handleAddToCart = async () => {
    try {
      await addCartItems(product._id, 1);
      toast.success("Product added to cart!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add product");
    }
  };

  const image =
    product.images?.[0] ||
    product.image ||
    "https://placehold.co/600x600?text=Product";

  const category =
    typeof product.category === "object"
      ? product.category?.name
      : product.category;

  return (
    <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative flex h-56 items-center justify-center overflow-hidden bg-slate-50 p-5">
        <img
          src={image}
          alt={product.name}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
        />

        <span
          className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${
            product.stock > 0
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-600"
          }`}
        >
          {product.stock > 0 ? "In Stock" : "Out of Stock"}
        </span>
      </div>

      <div className="p-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-indigo-600">
          {category || "General"}
        </p>

        <h3 className="mb-2 line-clamp-1 text-lg font-bold text-slate-800">
          {product.name}
        </h3>

        <p className="mb-4 text-xl font-extrabold text-slate-900">
          ₹{Number(product.price || 0).toLocaleString("en-IN")}
        </p>

        <button
          onClick={handleAddToCart}
          disabled={product.stock <= 0 || isAdding}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          <i
            className={`fa-solid ${
              isAdding ? "fa-spinner fa-spin" : "fa-cart-shopping"
            }`}
          ></i>

          {isAdding
            ? "Adding..."
            : product.stock > 0
              ? "Add to Cart"
              : "Out of Stock"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
