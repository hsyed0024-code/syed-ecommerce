/* src/components/Navbar.jsx */
import { Search, ShoppingCart, Sun, Moon, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left: Nav Links (desktop) */}
          <div className="hidden md:flex space-x-6">
            <a href="#" className="text-gray-700 hover:text-pink-600">Home</a>
            <a href="#" className="text-gray-700 hover:text-pink-600">Shop</a>
            <a href="#" className="text-gray-700 hover:text-pink-600">About</a>
            <a href="#" className="text-gray-700 hover:text-pink-600">Contact</a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-pink-600"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Center: Logo */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <a href="#" className="text-2xl font-bold text-pink-600">
              Watchify
            </a>
          </div>

          {/* Right: Icons + Login */}
          <div className="flex items-center space-x-4">
            <button className="text-gray-700 hover:text-pink-600">
              <Search size={20} />
            </button>
            <button className="relative text-gray-700 hover:text-pink-600">
              <ShoppingCart size={20} />
              {/* Cart Badge */}
              <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                2
              </span>
            </button>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="text-gray-700 hover:text-pink-600"
            >
              {darkMode ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button className="px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-md text-sm font-medium hover:from-pink-600 hover:to-purple-700">
              Login
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md px-6 py-4 space-y-2">
          <a href="#" className="block text-gray-700 hover:text-pink-600">Home</a>
          <a href="#" className="block text-gray-700 hover:text-pink-600">Shop</a>
          <a href="#" className="block text-gray-700 hover:text-pink-600">About</a>
          <a href="#" className="block text-gray-700 hover:text-pink-600">Contact</a>
        </div>
      )}
    </nav>
  );
}
