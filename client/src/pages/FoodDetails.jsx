import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, Minus, Plus, Clock, ArrowLeft, Leaf } from "lucide-react";
import api from "../api/axios.js";
import { useCart } from "../context/CartContext.jsx";
import { PageLoader } from "../components/Loader.jsx";

const FoodDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    const fetchFood = async () => {
      try {
        setLoading(true);
        const { data } = await api.get(`/foods/${id}`);
        setFood(data.food);
      } catch (error) {
        console.error("Failed to fetch food", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFood();
    setQuantity(1);
    window.scrollTo(0, 0);
  }, [id]);

  const handleAddToCart = async () => {
    setAdding(true);
    await addToCart(food._id, quantity);
    setAdding(false);
  };

  if (loading) return <PageLoader />;

  if (!food) {
    return (
      <div className="container-custom py-20 text-center">
        <p className="text-xl text-gray-500">Food item not found.</p>
        <Link to="/" className="btn-primary inline-block mt-4">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="container-custom py-8 animate-fade-in">
      <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-primary-600 mb-6 text-sm font-medium">
        <ArrowLeft className="w-4 h-4" /> Back to Menu
      </Link>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="relative">
          <img
            src={food.image}
            alt={food.name}
            className="w-full h-[320px] md:h-[440px] object-cover rounded-3xl shadow-lg"
          />
          {food.isPopular && (
            <span className="absolute top-4 left-4 bg-primary-600 text-white text-sm font-bold px-3 py-1.5 rounded-full">
              🔥 Popular
            </span>
          )}
        </div>

        <div className="flex flex-col justify-center">
          <span className="text-primary-600 font-semibold text-sm mb-2">{food.category}</span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">{food.name}</h1>

          <div className="flex items-center gap-4 mb-4 text-sm">
            <div className="flex items-center gap-1 bg-green-50 px-2.5 py-1 rounded text-green-700 font-bold">
              <Star className="w-4 h-4 fill-green-700" /> {food.rating}
            </div>
            <div className="flex items-center gap-1 text-gray-500">
              <Clock className="w-4 h-4" /> {food.prepTime}
            </div>
            <div className="flex items-center gap-1 text-gray-500">
              {food.isVeg ? (
                <>
                  <Leaf className="w-4 h-4 text-green-600" /> Veg
                </>
              ) : (
                "Non-Veg"
              )}
            </div>
          </div>

          <p className="text-gray-600 leading-relaxed mb-6">{food.description}</p>

          <p className="text-3xl font-extrabold text-gray-900 mb-6">${food.price.toFixed(2)}</p>

          <div className="flex items-center gap-6 mb-8">
            <span className="font-semibold text-gray-700">Quantity</span>
            <div className="flex items-center gap-4 bg-gray-100 rounded-full px-4 py-2">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="text-gray-600 hover:text-primary-600"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-bold w-6 text-center">{quantity}</span>
              <button onClick={() => setQuantity((q) => q + 1)} className="text-gray-600 hover:text-primary-600">
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <button onClick={handleAddToCart} disabled={adding} className="btn-primary w-full sm:w-auto">
            {adding ? "Adding..." : `Add to Cart · $${(food.price * quantity).toFixed(2)}`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodDetails;
