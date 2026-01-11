import { bouquets } from "../data/bouquets";
import BouquetCard from "../components/BouquetCard";

export default function Bouquets() {
  return (
    <div className="min-h-screen bg-[#FFF9F9] px-6 py-20">
      {/* Header Section */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-serif font-bold text-neutral-800 mb-6 italic">
          Fresh from the <span className="text-rose-500">Meadow</span>
        </h1>
        <div className="h-1 w-20 bg-rose-200 mx-auto mb-6 rounded-full"></div>
        <p className="text-lg text-gray-600 font-light leading-relaxed">
          Curated blooms for life’s most beautiful moments. From romantic roses to wild meadow sunflowers, find the perfect gift today.
        </p>
      </div>

      {/* Grid Layout */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
        {bouquets.map((bouquet) => (
          <BouquetCard key={bouquet.id} bouquet={bouquet} />
        ))}
      </div>
      
      {/* Aesthetic Footer Hint */}
      <div className="text-center mt-20 opacity-30">
        <p className="font-serif italic">Every bloom tells a story.</p>
      </div>
    </div>
  );
}