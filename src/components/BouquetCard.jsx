import { useCartStore } from "../store/useCartStore";
import { useFavoritesStore } from "../store/useFavoritesStore";
import { FaHeart, FaRegHeart, FaShoppingCart } from "react-icons/fa";
import { toast } from "react-toastify";

export default function BouquetCard({ bouquet }) {
  const addToCart = useCartStore((state) => state.addToCart);
  const addFavorite = useFavoritesStore((state) => state.addFavorite);
  const removeFavorite = useFavoritesStore((state) => state.removeFavorite);
  const isFavorite = useFavoritesStore((state) => state.isFavorite(bouquet.id));

  const handleCart = () => {
    addToCart(bouquet);
    toast.success(`${bouquet.name} added to cart 🌸`);
  };

  const toggleFavorite = () => {
    if (isFavorite) removeFavorite(bouquet.id);
    else addFavorite(bouquet);
  };

  return (
    <div className="card bg-base-100 shadow-lg hover:shadow-xl transition-shadow duration-300">
      <figure>
        <img
          src={bouquet.image}
          alt={bouquet.name}
          className="h-48 w-full object-cover rounded-t-lg"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{bouquet.name}</h2>
        <p className="text-gray-700">{bouquet.description}</p>
        <p className="text-pink-600 font-bold">${bouquet.price}</p>

        <div className="card-actions justify-between mt-2">
          <button onClick={handleCart} className="btn btn-primary btn-sm flex items-center gap-2">
            <FaShoppingCart /> Add to Cart
          </button>

          <button onClick={toggleFavorite} className="btn btn-ghost btn-sm">
            {isFavorite ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
          </button>
        </div>
      </div>
    </div>
  );
}
