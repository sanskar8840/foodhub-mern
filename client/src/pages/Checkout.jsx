import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { MapPin, CreditCard, Wallet, Banknote, CheckCircle2 } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const PAYMENT_METHODS = [
  { id: "card", label: "Credit / Debit Card", icon: CreditCard },
  { id: "wallet", label: "Digital Wallet", icon: Wallet },
  { id: "cod", label: "Cash on Delivery", icon: Banknote },
];

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [address, setAddress] = useState(user?.address || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [payment, setPayment] = useState("card");
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState(false);

  const items = cart.items || [];
  const deliveryFee = cartTotal > 20 || cartTotal === 0 ? 0 : 2.99;
  const tax = cartTotal * 0.05;
  const grandTotal = cartTotal + deliveryFee + tax;

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!address.trim() || !phone.trim()) {
      toast.error("Please fill in delivery address and phone number");
      return;
    }
    setPlacing(true);
    // Simulated order placement (checkout UI only, per spec)
    setTimeout(async () => {
      setPlacing(false);
      setPlaced(true);
      await clearCart();
      toast.success("Order placed successfully!");
      setTimeout(() => navigate("/"), 2500);
    }, 1200);
  };

  if (items.length === 0 && !placed) {
    navigate("/cart");
    return null;
  }

  if (placed) {
    return (
      <div className="container-custom py-24 flex flex-col items-center text-center animate-fade-in">
        <CheckCircle2 className="w-20 h-20 text-green-500 mb-4" />
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Order Placed!</h2>
        <p className="text-gray-500">Thank you for your order. Redirecting you home...</p>
      </div>
    );
  }

  return (
    <div className="container-custom py-8 animate-fade-in">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Checkout</h1>

      <form onSubmit={handlePlaceOrder} className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary-600" /> Delivery Details
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address</label>
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="input-field"
                  rows={3}
                  placeholder="Enter your full delivery address"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="input-field"
                  placeholder="Enter your phone number"
                  required
                />
              </div>
            </div>
          </div>

          <div className="card p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Payment Method</h2>
            <div className="space-y-3">
              {PAYMENT_METHODS.map((method) => {
                const Icon = method.icon;
                return (
                  <label
                    key={method.id}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      payment === method.id ? "border-primary-600 bg-primary-50" : "border-gray-200"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method.id}
                      checked={payment === method.id}
                      onChange={() => setPayment(method.id)}
                      className="accent-primary-600 w-4 h-4"
                    />
                    <Icon className="w-5 h-5 text-gray-600" />
                    <span className="font-medium text-gray-700">{method.label}</span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        <div className="card p-6 h-fit sticky top-24">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Order Summary</h2>
          <div className="space-y-2 max-h-48 overflow-y-auto mb-4 pr-1">
            {items.map(
              (item) =>
                item.food && (
                  <div key={item.food._id} className="flex justify-between text-sm text-gray-600">
                    <span className="truncate pr-2">
                      {item.food.name} × {item.quantity}
                    </span>
                    <span className="shrink-0">${(item.food.price * item.quantity).toFixed(2)}</span>
                  </div>
                )
            )}
          </div>
          <div className="border-t pt-4 space-y-2 text-sm text-gray-600 mb-4">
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
          <button type="submit" disabled={placing} className="btn-primary w-full">
            {placing ? "Placing Order..." : "Place Order"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
