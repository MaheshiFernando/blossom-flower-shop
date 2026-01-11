import { bouquets } from "../data/bouquets";
import { events } from "../data/events";
import BouquetCard from "../components/BouquetCard";
import EventCategoryCard from "../components/EventCatergoryCard";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

export default function Home() {
  const featuredBouquets = bouquets.slice(0, 4); 
  const featuredEvents = events.slice(0, 4);

  return (
    <div className="bg-[#FFFDFD] min-h-screen">
      {/* --- Elegant Hero Section --- */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Soft background glow */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-rose-100 rounded-full blur-[120px] opacity-50"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-50 rounded-full blur-[120px] opacity-50"></div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <span className="uppercase tracking-[0.4em] text-rose-500 font-semibold text-sm mb-4 block animate-fade-in">
            Est. 2025 • Luxury Florals
          </span>
          <h1 className="text-6xl md:text-8xl font-serif font-bold text-neutral-800 mb-6 leading-tight">
            Flowers made for <br />
            <span className="italic text-rose-400 font-light">Every Emotion</span>
          </h1>
          <p className="text-lg text-gray-600 mb-10 max-w-xl mx-auto font-light leading-relaxed">
            Crafting hand-picked seasonal bouquets that speak louder than words. 
            Delivered fresh from the meadow to your doorstep.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/bouquets" className="btn btn-lg rounded-full bg-neutral border-none text-white px-10 hover:bg-rose-600 transition-all shadow-xl shadow-rose-100">
              Shop Bouquets
            </Link>
            <Link to="/custom-order" className="btn btn-lg btn-outline rounded-full border-neutral text-neutral px-10 hover:bg-neutral hover:text-white">
              Custom Order
            </Link>
          </div>
        </div>
      </section>

      {/* --- Featured Bouquets --- */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-serif font-bold text-neutral-800">Our Best Sellers</h2>
            <p className="text-rose-400 font-medium mt-2">The most loved blooms this week</p>
          </div>
          <Link to="/bouquets" className="hidden sm:flex items-center gap-2 text-neutral hover:text-rose-500 font-semibold transition-colors">
            View Collection <FaArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {featuredBouquets.map((b) => (
            <BouquetCard key={b.id} bouquet={b} />
          ))}
        </div>
        
        <div className="sm:hidden text-center mt-10">
          <Link to="/bouquets" className="btn btn-ghost border-b border-neutral rounded-none px-8">View All</Link>
        </div>
      </section>

      {/* --- Curated Events Section (Wide Layout) --- */}
      <section className="bg-neutral-900 py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-white mb-4">Occasions We Elevate</h2>
            <p className="text-gray-400 max-w-lg mx-auto">From intimate weddings to grand celebrations, we provide the perfect floral backdrop.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredEvents.map((e) => (
              <EventCategoryCard key={e.id} event={e} />
            ))}
          </div>
          
          <div className="text-center mt-16">
            <Link to="/events" className="group text-white text-lg font-serif italic flex items-center justify-center gap-4 hover:text-rose-300 transition-colors">
              Plan your event with us 
              <span className="w-12 h-[1px] bg-rose-300 transition-all group-hover:w-20"></span>
            </Link>
          </div>
        </div>
      </section>

      {/* --- Trust Banner --- */}
      <section className="py-16 bg-rose-50 text-center">
         <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-serif font-bold text-lg">Fresh Daily</h4>
              <p className="text-sm text-gray-500">Cut and arranged every morning</p>
            </div>
            <div>
              <h4 className="font-serif font-bold text-lg">Fast Delivery</h4>
              <p className="text-sm text-gray-500">Same day delivery in most cities</p>
            </div>
            <div>
              <h4 className="font-serif font-bold text-lg">Eco Friendly</h4>
              <p className="text-sm text-gray-500">100% biodegradable packaging</p>
            </div>
         </div>
      </section>
    </div>
  );
}