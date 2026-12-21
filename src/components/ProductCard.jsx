import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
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
      {/* Product Image */}
      <div className="relative flex h-56 items-center justify-center overflow-hidden bg-slate-50 p-5">
        <img
          src={image}
          alt={product.name}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
        />

        {/* Stock Badge */}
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

      {/* Product Details */}
      <div className="p-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-indigo-600">
          {category || "General"}
        </p>

        <h3 className="mb-2 line-clamp-1 text-lg font-bold text-slate-800 transition-colors group-hover:text-indigo-600">
          {product.name}
        </h3>

        <p className="mb-4 text-xl font-extrabold text-slate-900">
          ₹{Number(product.price || 0).toLocaleString("en-IN")}
        </p>

        <Link
          to={`/products/${product._id}`}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
        >
          View Product
          <i className="fa-solid fa-arrow-right"></i>
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
