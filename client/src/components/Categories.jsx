const CATEGORY_DATA = [
  { name: "Pizza", emoji: "🍕", color: "bg-red-50 hover:bg-red-100" },
  { name: "Burger", emoji: "🍔", color: "bg-yellow-50 hover:bg-yellow-100" },
  { name: "Pasta", emoji: "🍝", color: "bg-orange-50 hover:bg-orange-100" },
  { name: "Biryani", emoji: "🍛", color: "bg-amber-50 hover:bg-amber-100" },
  { name: "Coffee", emoji: "☕", color: "bg-stone-50 hover:bg-stone-100" },
  { name: "Desserts", emoji: "🍰", color: "bg-pink-50 hover:bg-pink-100" },
  { name: "Drinks", emoji: "🥤", color: "bg-blue-50 hover:bg-blue-100" },
];

const Categories = ({ activeCategory, onSelect }) => {
  return (
    <section id="categories" className="container-custom py-10">
      <h2 className="section-title mb-8">Explore Categories</h2>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-8 gap-4">
        <button
          onClick={() => onSelect("All")}
          className={`flex flex-col items-center justify-center gap-2 p-4 rounded-2xl transition-all border-2 ${
            activeCategory === "All" ? "border-primary-600 bg-primary-50" : "border-transparent bg-gray-50 hover:bg-gray-100"
          }`}
        >
          <span className="text-3xl">🍽️</span>
          <span className="text-sm font-semibold text-gray-700">All</span>
        </button>
        {CATEGORY_DATA.map((cat) => (
          <button
            key={cat.name}
            onClick={() => onSelect(cat.name)}
            className={`flex flex-col items-center justify-center gap-2 p-4 rounded-2xl transition-all border-2 ${cat.color} ${
              activeCategory === cat.name ? "border-primary-600" : "border-transparent"
            }`}
          >
            <span className="text-3xl">{cat.emoji}</span>
            <span className="text-sm font-semibold text-gray-700">{cat.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
};

export default Categories;
