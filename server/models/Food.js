import mongoose from "mongoose";

const foodSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    category: {
      type: String,
      required: true,
      enum: ["Pizza", "Burger", "Pasta", "Biryani", "Coffee", "Desserts", "Drinks"],
    },
    image: { type: String, required: true },
    rating: { type: Number, default: 4.5, min: 0, max: 5 },
    isPopular: { type: Boolean, default: false },
    isVeg: { type: Boolean, default: true },
    prepTime: { type: String, default: "20-30 min" },
  },
  { timestamps: true }
);

foodSchema.index({ name: "text", description: "text" });

export default mongoose.model("Food", foodSchema);
