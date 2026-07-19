import { Link } from "react-router-dom";
import { Star, Plus, Leaf } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";

const FoodCard = ({ food }) => {
  const { addToCart } = useCart();

  return (
    <div className="card overflow-hidden group animate-fade-in">
      <Link to={`/food/${food._id}`} className="block relative overflow-hidden h-44">
        <img
          src={food.image}
          alt={food.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        {food.isPopular && (
          <span className="absolute top-3 left-3 bg-primary-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
            🔥 Popular
          </span>
        )}
        <span className="absolute top-3 right-3 bg-white/90 rounded-full p-1.5">
          {food.isVeg ? (
            <Leaf className="w-3.5 h-3.5 text-green-600" />
          ) : (
            <span className="block w-3.5 h-3.5 rounded-sm border-2 border-red-600 relative">
              <span className="absolute inset-0.5 bg-red-600 rounded-full" />
            </span>
          )}
        </span>
      </Link>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <Link to={`/food/${food._id}`}>
            <h3 className="font-semibold text-gray-800 line-clamp-1 hover:text-primary-600 transition-colors">
              {food.name}
            </h3>
          </Link>
          <div className="flex items-center gap-1 shrink-0 bg-green-50 px-1.5 py-0.5 rounded text-xs font-bold text-green-700">
            <Star className="w-3 h-3 fill-green-700" />
            {food.rating}
          </div>
        </div>
        <p className="text-gray-500 text-sm line-clamp-2 mb-3">{food.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-gray-900">${food.price.toFixed(2)}</span>
          <button
            onClick={() => addToCart(food._id, 1)}
            className="bg-primary-600 hover:bg-primary-700 text-white p-2 rounded-full transition-all active:scale-90 shadow-md"
            aria-label={`Add ${food.name} to cart`}
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
