import { createContext, useContext, useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import api from "../api/axios.js";
import { useAuth } from "./AuthContext.jsx";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!user) {
      setCart({ items: [] });
      return;
    }
    try {
      setLoading(true);
      const { data } = await api.get("/cart");
      setCart(data.cart);
    } catch (error) {
      console.error("Failed to fetch cart", error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = async (foodId, quantity = 1) => {
    if (!user) {
      toast.error("Please login to add items to cart");
      return false;
    }
    try {
      const { data } = await api.post("/cart", { foodId, quantity });
      setCart(data.cart);
      toast.success("Added to cart!");
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add to cart");
      return false;
    }
  };

  const updateQuantity = async (foodId, quantity) => {
    try {
      const { data } = await api.put(`/cart/${foodId}`, { quantity });
      setCart(data.cart);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update quantity");
    }
  };

  const removeFromCart = async (foodId) => {
    try {
      const { data } = await api.delete(`/cart/${foodId}`);
      setCart(data.cart);
      toast.success("Item removed from cart");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to remove item");
    }
  };

  const clearCart = async () => {
    try {
      const { data } = await api.delete("/cart");
      setCart(data.cart);
    } catch (error) {
      toast.error("Failed to clear cart");
    }
  };

  const cartCount = cart.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;
  const cartTotal =
    cart.items?.reduce((sum, item) => sum + (item.food?.price || 0) * item.quantity, 0) || 0;

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        cartCount,
        cartTotal,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
