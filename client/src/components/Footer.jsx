import { Link } from "react-router-dom";
import { UtensilsCrossed, Facebook, Instagram, Twitter, MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="container-custom py-12 grid sm:grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-4">
            <div className="bg-primary-600 p-2 rounded-xl">
              <UtensilsCrossed className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-extrabold text-white">
              Food<span className="text-primary-500">Hub</span>
            </span>
          </Link>
          <p className="text-sm text-gray-400 mb-4">
            Delicious food delivered fast, right to your doorstep. Order now and satisfy your cravings.
          </p>
          <div className="flex gap-3">
            <a href="#" className="bg-gray-800 hover:bg-primary-600 p-2 rounded-full transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" className="bg-gray-800 hover:bg-primary-600 p-2 rounded-full transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="bg-gray-800 hover:bg-primary-600 p-2 rounded-full transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-primary-500 transition-colors">Home</Link></li>
            <li><Link to="/cart" className="hover:text-primary-500 transition-colors">Cart</Link></li>
            <li><Link to="/login" className="hover:text-primary-500 transition-colors">Login</Link></li>
            <li><Link to="/register" className="hover:text-primary-500 transition-colors">Sign Up</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Categories</h4>
          <ul className="space-y-2 text-sm">
            <li>Pizza</li>
            <li>Burger</li>
            <li>Biryani</li>
            <li>Desserts</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Contact Us</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary-500" /> 123 Food Street, Flavor Town</li>
            <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary-500" /> +1 (555) 123-4567</li>
            <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-primary-500" /> support@foodhub.com</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 py-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} FoodHub. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
