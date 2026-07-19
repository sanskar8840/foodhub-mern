import { Link } from "react-router-dom";
import { Home } from "lucide-react";

const NotFound = () => (
  <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
    <h1 className="text-8xl font-extrabold text-primary-600">404</h1>
    <p className="text-xl font-semibold text-gray-800 mt-4 mb-2">Page not found</p>
    <p className="text-gray-500 mb-6">The page you're looking for doesn't exist.</p>
    <Link to="/" className="btn-primary flex items-center gap-2">
      <Home className="w-4 h-4" /> Back to Home
    </Link>
  </div>
);

export default NotFound;
