export default function EventCategoryCard({ event }) {
  return (
    <div className="group relative h-[320px] w-full overflow-hidden rounded-[1.5rem] cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500">
      {/* Background Image */}
      <img 
        src={event.image} 
        alt={event.name} 
        className="h-full w-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
      />
      
      {/* Softer Gradient for Light Theme */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />

      {/* Content Layer */}
      <div className="absolute inset-0 flex flex-col justify-end p-5">
        <h3 className="text-lg font-serif font-bold text-white italic">
          {event.name}
        </h3>
        
        {/* Animated Accent Line */}
        <div className="w-6 h-[1.5px] bg-rose-400 mt-2 group-hover:w-full transition-all duration-500" />
        
        {/* Shortened description for smaller cards */}
        <p className="text-[10px] text-gray-200 uppercase tracking-tighter mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-1">
          {event.description}
        </p>
      </div>
    </div>
  );
}