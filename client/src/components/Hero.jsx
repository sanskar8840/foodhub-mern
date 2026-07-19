import { Link } from "react-router-dom";
import { ArrowRight, Star, Clock, Truck } from "lucide-react";

const Hero = () => {
  return (
    <section className="bg-gradient-to-br from-primary-50 via-white to-orange-50 overflow-hidden">
      <div className="container-custom py-12 md:py-20 grid md:grid-cols-2 gap-10 items-center">
        <div className="animate-slide-up">
          <span className="inline-block bg-primary-100 text-primary-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            🔥 Fastest Delivery in Town
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
            Delicious Food, <br />
            <span className="text-primary-600">Delivered Fast</span>
          </h1>
          <p className="text-gray-600 text-lg mb-8 max-w-md">
            Order from your favorite restaurants and get fresh, hot meals delivered right to your doorstep in
            minutes.
          </p>
          <div className="flex flex-wrap gap-4 mb-10">
            <a href="#popular" className="btn-primary flex items-center gap-2">
              Order Now <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#categories" className="btn-outline">
              Browse Menu
            </a>
          </div>

          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <div className="bg-primary-100 p-2 rounded-full">
                <Star className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <p className="font-bold text-gray-800 text-sm">4.8/5 Rating</p>
                <p className="text-xs text-gray-500">10k+ Reviews</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-primary-100 p-2 rounded-full">
                <Clock className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <p className="font-bold text-gray-800 text-sm">30 Min</p>
                <p className="text-xs text-gray-500">Avg Delivery</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-primary-100 p-2 rounded-full">
                <Truck className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <p className="font-bold text-gray-800 text-sm">Free Delivery</p>
                <p className="text-xs text-gray-500">On orders $20+</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative animate-fade-in">
          <div className="absolute inset-0 bg-primary-400 rounded-full blur-3xl opacity-20 scale-90" />
          <img
            src="https://images.unsplash.com/photo-1601924582970-9238bcb495d9?w=800"
            alt="Delicious food spread"
            className="relative rounded-3xl shadow-2xl w-full h-[380px] md:h-[480px] object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
