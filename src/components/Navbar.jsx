import React, { useState } from "react";
import logo from "../assets/logo.png";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const { cartItems } = useCart();
  const cartCount = cartItems.length;

  const { isAuthenticated, user, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-slate-200/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20 gap-4 md:gap-8">
          <a
            href="/"
            className="flex items-center gap-2.5 shrink-0 group focus:outline-none"
          >
            <div className="p-1.5 bg-blue-50 rounded-xl group-hover:bg-blue-100 transition-colors">
              <img
                src={logo}
                alt="StoreHub"
                className="h-8 w-8 object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
              StoreHub
            </span>
          </a>

          <div className="hidden md:flex flex-1 max-w-xl">
            <div className="relative w-full flex items-center bg-slate-100/80 hover:bg-slate-100 focus-within:bg-white border border-transparent focus-within:border-blue-500 rounded-full px-4 py-2.5 transition-all duration-200 focus-within:ring-4 focus-within:ring-blue-500/10 focus-within:shadow-sm">
              <i className="fa-solid fa-magnifying-glass text-slate-400 text-sm mr-3"></i>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search electronics, fashion, books..."
                className="w-full bg-transparent outline-none text-sm text-slate-800 placeholder:text-slate-400"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="text-slate-400 hover:text-slate-600 ml-2 focus:outline-none"
                  aria-label="Clear search"
                >
                  <i className="fa-solid fa-xmark text-sm"></i>
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Cart Button with Badge */}
            <a
              href="/cart"
              className="relative flex items-center gap-2 px-3.5 py-2 rounded-full text-slate-700 hover:text-blue-600 hover:bg-blue-50/70 transition-all duration-200 group"
            >
              <div className="relative">
                <i className="fa-solid fa-cart-shopping text-lg transition-transform duration-200 group-hover:-translate-y-0.5"></i>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold text-white ring-2 ring-white">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:block text-sm font-semibold">
                Cart
              </span>
            </a>

            {/* Divider */}
            <div className="h-5 w-px bg-slate-200 hidden sm:block"></div>

            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-slate-700">
                  {user?.name?.charAt(0).toUpperCase() + user?.name?.slice(1)}
                </span>

                <button
                  onClick={logout}
                  className="px-4 py-2 rounded-full cursor-pointer bg-slate-900 text-white hover:bg-blue-600 text-sm font-semibold"
                >
                  Logout
                </button>
              </div>
            ) : (
              <a
                href="/login"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 text-white hover:bg-blue-600 text-sm font-semibold"
              >
                <i className="fa-regular fa-user text-xs"></i>
                <span>Login</span>
              </a>
            )}
          </div>
        </div>

        <div className="pb-3 md:hidden">
          <div className="flex items-center bg-slate-100 focus-within:bg-white border border-transparent focus-within:border-blue-500 rounded-full px-4 py-2 transition-all focus-within:ring-2 focus-within:ring-blue-500/10">
            <i className="fa-solid fa-magnifying-glass text-slate-400 text-sm mr-2.5"></i>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-transparent outline-none text-sm text-slate-800 placeholder:text-slate-400"
            />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
