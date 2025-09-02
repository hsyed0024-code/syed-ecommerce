/* src/components/Hero.jsx */
import { ShoppingBag, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      className="
        relative bg-gradient-to-r from-pink-50 via-purple-50 to-indigo-50
        py-16 sm:py-24
      "
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left side: Text content */}
        <div className="text-center lg:text-left">
          <span className="inline-block text-sm font-medium text-pink-600 uppercase tracking-wide">
            New Collection 2025
          </span>

          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
            Timeless Watches for Every Occasion
          </h1>

          <p className="mt-6 text-lg text-gray-600 max-w-xl mx-auto lg:mx-0">
            Discover our curated collection of premium watches, blending
            elegance, technology, and durability to suit your lifestyle.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button
              className="
                flex items-center justify-center gap-2 px-6 py-3 rounded-xl
                bg-gradient-to-r from-pink-500 to-purple-600
                text-white font-medium text-lg shadow-md
                hover:from-pink-600 hover:to-purple-700 transition-colors
              "
            >
              <ShoppingBag size={20} />
              Shop Now
            </button>

            <button
              className="
                flex items-center justify-center gap-2 px-6 py-3 rounded-xl
                border border-gray-300 text-gray-700 font-medium text-lg
                hover:bg-gray-100 transition-colors
              "
            >
              Learn More
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Right side: Hero Image */}
        <div className="flex justify-center lg:justify-end">
          <img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80"
            alt="Hero Watch"
            className="w-full max-w-md lg:max-w-lg rounded-2xl shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}
