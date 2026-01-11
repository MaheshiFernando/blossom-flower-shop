import { useFavoritesStore } from "../store/useFavoritesStore";

export default function Favorites() {
  const favorites = useFavoritesStore((state) => state.favorites);

  if (favorites.length === 0)
    return <p className="text-center mt-12">No favorite bouquets yet 🌸</p>;

  return (
    <div className="min-h-screen bg-pink-50 px-6 py-12">
      <h1 className="text-3xl font-bold text-center mb-8">Your Favorites 💖</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {favorites.map((b) => (
          <div key={b.id} className="card bg-base-100 shadow-lg p-4">
            <img src={b.image} alt={b.name} className="h-40 w-full object-cover mb-2 rounded-lg" />
            <h2 className="font-bold">{b.name}</h2>
            <p className="text-pink-600 font-bold">${b.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
