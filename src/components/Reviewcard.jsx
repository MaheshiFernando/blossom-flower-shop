import { FaStar, FaQuoteLeft } from "react-icons/fa";

export default function ReviewCard({ review }) {
  return (
    <div className="relative group bg-white p-8 rounded-[2rem] border border-rose-100 shadow-sm hover:shadow-xl hover:shadow-rose-100 transition-all duration-500">
      {/* Decorative Quote Icon */}
      <FaQuoteLeft className="absolute top-6 right-8 text-rose-100 text-4xl group-hover:text-rose-200 transition-colors" />

      <div className="flex flex-col h-full">
        {/* Rating Stars */}
        <div className="flex text-rose-400 gap-1 mb-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <FaStar 
              key={i} 
              className={i < review.rating ? "text-rose-400" : "text-gray-200"} 
              size={14}
            />
          ))}
        </div>

        {/* Review Text */}
        <p className="text-neutral-700 italic font-serif leading-relaxed mb-6 flex-grow">
          "{review.comment}"
        </p>

        {/* User Info */}
        <div className="flex items-center gap-3 pt-4 border-t border-rose-50">
          <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-rose-100 to-rose-200 flex items-center justify-center font-bold text-rose-500 text-xs">
            {review.name.charAt(0)}
          </div>
          <div>
            <div className="font-bold text-neutral-800 text-sm">{review.name}</div>
            <div className="text-[10px] text-gray-400 uppercase tracking-widest">Verified Customer</div>
          </div>
        </div>
      </div>
    </div>
  );
}