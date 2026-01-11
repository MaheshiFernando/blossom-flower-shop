import ReviewCard from "../components/Reviewcard";
import { reviews } from "../data/reviews";

export default function Reviews() {
  return (
    <div className="min-h-screen bg-[#FFFBFB] px-6 py-20">
      {/* Header Section */}
      <div className="max-w-3xl mx-auto text-center mb-20">
        <span className="text-rose-500 uppercase tracking-[0.3em] text-[10px] font-bold">
          Kind Words
        </span>
        <h1 className="text-5xl font-serif font-bold text-neutral-800 mt-4 mb-6">
          Shared <span className="italic font-light text-rose-400">Smiles</span>
        </h1>
        <div className="h-1 w-12 bg-rose-200 mx-auto rounded-full mb-6"></div>
        <p className="text-gray-500 text-lg font-light">
          Nothing makes us happier than knowing our blooms helped brighten your most precious moments.
        </p>
      </div>

      {/* Grid Layout */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {reviews.map((r) => (
          <ReviewCard key={r.id} review={r} />
        ))}
      </div>

      {/* Footer Invite */}
      <div className="mt-20 text-center">
        <p className="text-neutral-400 font-serif italic mb-4 text-sm">Have a Blossom story to share?</p>
        <button className="btn btn-ghost hover:bg-rose-50 text-rose-500 rounded-full px-8 border border-rose-200">
          Write a Review
        </button>
      </div>
    </div>
  );
}