import { Link, useNavigate } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";
import { PageLoader } from "../components/Loader.jsx";

const Cart = () => {
  const { cart, loading, cartTotal, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  if (loading) return <PageLoader />;

  const items = cart.items || [];
  const deliveryFee = cartTotal > 20 || cartTotal === 0 ? 0 : 2.99;
  const tax = cartTotal * 0.05;
  const grandTotal = cartTotal + deliveryFee + tax;

  if (items.length === 0) {
    return (
      <div className="container-custom py-20 flex flex-col items-center text-center animate-fade-in">
        <ShoppingBag className="w-20 h-20 text-gray-300 mb-4" />
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-6">Looks like you haven't added anything yet.</p>
        <Link to="/" className="btn-primary">
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="container-custom py-8 animate-fade-in">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Your Cart</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map(
            (item) =>
              item.food && (
                <div
                  key={item.food._id}
                  className="card flex items-center gap-4 p-4"
                >
                  <img
                    src={item.food.image}
                    alt={item.food.name}
                    className="w-20 h-20 object-cover rounded-xl shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-800 truncate">{item.food.name}</h3>
                    <p className="text-sm text-gray-500">${item.food.price.toFixed(2)} each</p>
                  </div>
                  <div className="flex items-center gap-3 bg-gray-100 rounded-full px-3 py-1.5">
                    <button
                      onClick={() =>
                        item.quantity > 1
                          ? updateQuantity(item.food._id, item.quantity - 1)
                          : removeFromCart(item.food._id)
                      }
                      className="text-gray-600 hover:text-primary-600"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-bold w-5 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.food._id, item.quantity + 1)}
                      className="text-gray-600 hover:text-primary-600"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="font-bold text-gray-900 w-16 text-right shrink-0">
                    ${(item.food.price * item.quantity).toFixed(2)}
                  </p>
                  <button
                    onClick={() => removeFromCart(item.food._id)}
                    className="text-gray-400 hover:text-red-500 transition-colors shrink-0"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              )
          )}
        </div>

        <div className="card p-6 h-fit sticky top-24">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Order Summary</h2>
          <div className="space-y-3 text-sm text-gray-600 mb-4">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span>{deliveryFee === 0 ? "Free" : `$${deliveryFee.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (5%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
          </div>
          <div className="border-t pt-4 flex justify-between font-bold text-gray-900 text-lg mb-6">
            <span>Total</span>
            <span>${grandTotal.toFixed(2)}</span>
          </div>
          <button onClick={() => navigate("/checkout")} className="btn-primary w-full">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
