import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Food from "../models/Food.js";

dotenv.config();

const foods = [
  // Pizza
  {
    name: "Margherita Pizza",
    description: "Classic delight with 100% real mozzarella cheese and fresh basil.",
    price: 249,
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=600",
    isPopular: true,
    isVeg: true,
    rating: 4.6,
  },
  {
    name: "Pepperoni Pizza",
    description: "Loaded with spicy pepperoni and extra melted cheese.",
    price: 349,
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600",
    isPopular: true,
    isVeg: false,
    rating: 4.7,
  },
  {
    name: "Farmhouse Pizza",
    description: "Loaded with onion, capsicum, tomato, and mushroom.",
    price: 299,
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=600",
    isVeg: true,
    rating: 4.4,
  },
  // Burger
  {
    name: "Classic Cheeseburger",
    description: "Juicy grilled patty with cheddar cheese, lettuce, and tomato.",
    price: 179,
    category: "Burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
    isPopular: true,
    isVeg: false,
    rating: 4.5,
  },
  {
    name: "Veggie Burger",
    description: "Crispy veggie patty topped with fresh greens and special sauce.",
    price: 149,
    category: "Burger",
    image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=600",
    isVeg: true,
    rating: 4.3,
  },
  {
    name: "Double Patty Burger",
    description: "Double beef patty stacked with cheese, pickles, and BBQ sauce.",
    price: 249,
    category: "Burger",
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600",
    isVeg: false,
    rating: 4.8,
  },
  // Pasta
  {
    name: "Alfredo Pasta",
    description: "Creamy white sauce pasta tossed with herbs and parmesan.",
    price: 229,
    category: "Pasta",
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=600",
    isPopular: true,
    isVeg: true,
    rating: 4.5,
  },
  {
    name: "Arrabbiata Pasta",
    description: "Spicy tomato-based pasta with garlic and chili flakes.",
    price: 219,
    category: "Pasta",
    image: "https://images.unsplash.com/photo-1608219992759-8d74ed8d76eb?w=600",
    isVeg: true,
    rating: 4.4,
  },
  // Biryani
  {
    name: "Chicken Biryani",
    description: "Fragrant basmati rice cooked with tender chicken and spices.",
    price: 289,
    category: "Biryani",
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=600",
    isPopular: true,
    isVeg: false,
    rating: 4.9,
  },
  {
    name: "Veg Biryani",
    description: "Aromatic rice cooked with mixed vegetables and saffron.",
    price: 219,
    category: "Biryani",
    image: "https://images.unsplash.com/photo-1642821373181-696a54913e93?w=600",
    isVeg: true,
    rating: 4.3,
  },
  // Coffee
  {
    name: "Cappuccino",
    description: "Rich espresso topped with steamed milk foam.",
    price: 99,
    category: "Coffee",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600",
    isVeg: true,
    rating: 4.6,
  },
  {
    name: "Cold Coffee",
    description: "Chilled blended coffee topped with whipped cream.",
    price: 129,
    category: "Coffee",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600",
    isPopular: true,
    isVeg: true,
    rating: 4.5,
  },
  // Desserts
  {
    name: "Chocolate Brownie",
    description: "Warm fudgy brownie served with vanilla ice cream.",
    price: 149,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600",
    isPopular: true,
    isVeg: true,
    rating: 4.8,
  },
  {
    name: "New York Cheesecake",
    description: "Creamy classic cheesecake with a buttery graham crust.",
    price: 179,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=600",
    isVeg: true,
    rating: 4.7,
  },
  // Drinks
  {
    name: "Fresh Lime Soda",
    description: "Refreshing lime soda, sweet or salted, served chilled.",
    price: 79,
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=600",
    isVeg: true,
    rating: 4.2,
  },
  {
    name: "Mango Smoothie",
    description: "Thick and creamy smoothie made with fresh mangoes.",
    price: 119,
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=600",
    isPopular: true,
    isVeg: true,
    rating: 4.6,
  },
];

const importData = async () => {
  try {
    await connectDB();
    await Food.deleteMany();
    await Food.insertMany(foods);
    console.log("✅ Sample food data imported successfully!");
    process.exit();
  } catch (error) {
    console.error(`❌ Error importing data: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await connectDB();
    await Food.deleteMany();
    console.log("🗑️  Food data destroyed!");
    process.exit();
  } catch (error) {
    console.error(`❌ Error destroying data: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === "-d") {
  destroyData();
} else {
  importData();
}
