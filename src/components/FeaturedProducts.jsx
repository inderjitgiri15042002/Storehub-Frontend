import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";
import { useProducts } from "../context/ProductContext";

const FeaturedProducts = () => {
  const { products, fetchProducts, loading, error } = useProducts();

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-indigo-600">
              Our Collection
            </p>

            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Featured Products
            </h2>

            <p className="mt-3 max-w-xl text-slate-500">
              Discover our handpicked products and find something you love.
            </p>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center gap-2 font-semibold text-indigo-600 transition hover:text-indigo-800"
          >
            View All Products
            <i className="fa-solid fa-arrow-right"></i>
          </Link>
        </div>

        {/* Loading State */}
        {loading && (
          <p className="py-12 text-center text-slate-500">
            Loading products...
          </p>
        )}

        {/* Error State */}
        {!loading && error && (
          <p className="py-12 text-center text-red-500">{error}</p>
        )}

        {/* Empty State */}
        {!loading && !error && products.length === 0 && (
          <p className="py-12 text-center text-slate-500">
            No products available right now.
          </p>
        )}

        {/* Product Grid */}
        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.slice(0, 8).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;
