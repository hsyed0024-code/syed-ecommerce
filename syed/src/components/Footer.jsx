/* src/components/Footer.jsx */
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {/* Column 1: Brand + Info */}
          <div>
            <h2 className="text-2xl font-bold text-white">Watchify</h2>
            <p className="mt-3 text-sm">
              Your one-stop shop for premium watches. Timeless style, modern
              elegance.
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="hover:text-pink-500">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-pink-500">
                <Twitter size={20} />
              </a>
              <a href="#" className="hover:text-pink-500">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-pink-500">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Column 2: Company */}
          <div>
            <h3 className="text-lg font-semibold text-white">Company</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href="#" className="hover:text-pink-500">About Us</a></li>
              <li><a href="#" className="hover:text-pink-500">Careers</a></li>
              <li><a href="#" className="hover:text-pink-500">Press</a></li>
              <li><a href="#" className="hover:text-pink-500">Blog</a></li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div>
            <h3 className="text-lg font-semibold text-white">Resources</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href="#" className="hover:text-pink-500">Help Center</a></li>
              <li><a href="#" className="hover:text-pink-500">FAQs</a></li>
              <li><a href="#" className="hover:text-pink-500">Community</a></li>
              <li><a href="#" className="hover:text-pink-500">Support</a></li>
            </ul>
          </div>

          {/* Column 4: Useful Links */}
          <div>
            <h3 className="text-lg font-semibold text-white">Useful Links</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href="#" className="hover:text-pink-500">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-pink-500">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-pink-500">Returns</a></li>
              <li><a href="#" className="hover:text-pink-500">Track Order</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Watchify. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
