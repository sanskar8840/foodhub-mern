import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { SearchX } from "lucide-react";
import api from "../api/axios.js";
import Hero from "../components/Hero.jsx";
import Categories from "../components/Categories.jsx";
import FoodCard from "../components/FoodCard.jsx";
import { FoodCardSkeleton } from "../components/Loader.jsx";

const Home = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";

  const [foods, setFoods] = useState([]);
  const [popularFoods, setPopularFoods] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  const fetchFoods = useCallback(async () => {
    try {
      setLoading(true);
      const params = {};
      if (searchQuery) params.search = searchQuery;
      if (activeCategory !== "All") params.category = activeCategory;

      const { data } = await api.get("/foods", { params });
      setFoods(data.foods);
    } catch (error) {
      console.error("Failed to fetch foods", error);
    } finally {
      setLoading(false);
    }
  }, [searchQuery, activeCategory]);

  const fetchPopular = useCallback(async () => {
    try {
      const { data } = await api.get("/foods", { params: { popular: "true" } });
      setPopularFoods(data.foods);
    } catch (error) {
      console.error("Failed to fetch popular foods", error);
    }
  }, []);

  useEffect(() => {
    fetchFoods();
  }, [fetchFoods]);

  useEffect(() => {
    fetchPopular();
  }, [fetchPopular]);

  return (
    <div>
      {!searchQuery && <Hero />}

      <Categories activeCategory={activeCategory} onSelect={setActiveCategory} />

      {!searchQuery && popularFoods.length > 0 && (
        <section id="popular" className="container-custom py-10">
          <h2 className="section-title mb-8">🔥 Popular Right Now</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {popularFoods.map((food) => (
              <FoodCard key={food._id} food={food} />
            ))}
          </div>
        </section>
      )}

      <section className="container-custom py-10">
        <h2 className="section-title mb-8">
          {searchQuery ? `Search results for "${searchQuery}"` : activeCategory === "All" ? "All Dishes" : activeCategory}
        </h2>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <FoodCardSkeleton key={i} />
            ))}
          </div>
        ) : foods.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <SearchX className="w-16 h-16 mb-4" />
            <p className="text-lg font-medium">No dishes found</p>
            <p className="text-sm">Try a different search or category</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {foods.map((food) => (
              <FoodCard key={food._id} food={food} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
