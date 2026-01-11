import EventCategoryCard from "../components/EventCatergoryCard";
import { events } from "../data/events";

export default function Events() {
  return (
    // Changed to a very soft Rose-White background to match the "Blossom" aesthetic
    <div className="min-h-screen bg-[#FFFBFB] px-4 md:px-10 py-20">
      {/* Header Section */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <div className="inline-block px-4 py-1 bg-rose-50 border border-rose-100 rounded-full mb-6">
          <span className="text-rose-500 uppercase tracking-[0.3em] text-[10px] font-bold">
            Professional Floral Styling
          </span>
        </div>
        
        <h1 className="text-5xl md:text-6xl font-serif font-bold text-neutral-800 mb-6">
          Moments <span className="italic font-light text-rose-400">Refined</span>
        </h1>
        
        <p className="text-gray-500 text-lg font-light max-w-2xl mx-auto leading-relaxed">
          Bespoke arrangements designed to set the stage for memories that last a lifetime.
        </p>
      </div>

      {/* 5-Column Grid Layout */}
      <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {events.map((event) => (
          <EventCategoryCard key={event.id} event={event} />
        ))}
      </div>

      {/* Luxury Footer CTA */}
      <div className="mt-24 text-center border-t border-rose-100 pt-16">
        <h2 className="text-2xl font-serif italic text-neutral-800 mb-2">Planning something special?</h2>
        <p className="text-gray-400 mb-8 text-sm">Our floral stylists are available for private consultations.</p>
        <button className="btn btn-outline border-rose-300 text-rose-500 hover:bg-rose-500 hover:border-rose-500 rounded-full px-10 btn-sm h-12 uppercase tracking-widest text-[10px] transition-all">
          Inquire Now
        </button>
      </div>
    </div>
  );
}