import React from "react";
import HomeImage from "../assets/HeroImage.jpg";
import { Feature } from "motion";
import FeaturedProducts from "../components/FeaturedProducts";
// import "./Home.css";

const Home = () => {
  return (
    <>
      <section className="bg-gradient-to-br from-indigo-50 via-white to-purple-50 px-4 py-16 sm:px-8 md:py-24 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-12 md:flex-row">
          {/* Left Content */}
          <div className="w-full text-center md:w-1/2 md:text-left">
            <p className="mb-5 inline-block rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
              ✨ New Season Collection
            </p>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Everyday tech &
              <br />
              <span className="block text-indigo-600">Timeless fashion,</span>
              <span className="animated-text">Delivered across India.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-gray-600 sm:text-lg md:mx-0">
              Curated audio gear, tailored menswear, home essentials, and
              bestselling books with fast pan-India shipping and instant UPI
              checkout.
            </p>

            <a
              href="/products"
              className="mt-9 inline-block rounded-xl bg-indigo-600 px-8 py-4 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-1 hover:bg-indigo-700"
            >
              Shop Now →
            </a>
          </div>

          {/* Right Image */}
          <div className="w-full md:w-1/2">
            <img
              src={HomeImage}
              alt="StoreHub Collection"
              className="h-72 w-full rounded-3xl object-cover shadow-2xl sm:h-96 lg:h-[480px]"
            />
          </div>
        </div>
      </section>
      <FeaturedProducts />
    </>
  );
};

export default Home;
