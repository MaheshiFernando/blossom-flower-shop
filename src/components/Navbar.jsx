import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { MdLocalFlorist } from "react-icons/md"; // Reliable, beautiful material flower icon

export default function Navbar() {
  return (
    <nav className="navbar bg-base-100/90 backdrop-blur-lg sticky top-0 z-50 border-b border-rose-100 px-4 md:px-10">
      {/* Logo Section */}
      <div className="flex-1">
        <Link 
          to="/" 
          className="flex items-center gap-3 group transition-transform active:scale-95"
        >
          <div className="bg-rose-50 p-2 rounded-2xl group-hover:bg-rose-100 transition-colors border border-rose-100">
            <MdLocalFlorist className="text-rose-500 text-3xl" />
          </div>
          <span className="text-2xl font-serif font-bold tracking-tight text-neutral-700">
            Blossom
          </span>
        </Link>
      </div>

      {/* Navigation Links - Centered feeling */}
      <div className="hidden lg:flex items-center gap-6 mr-8">
        <Link to="/bouquets" className="text-sm font-medium hover:text-rose-500 transition-colors uppercase tracking-widest">Shop</Link>
        <Link to="/events" className="text-sm font-medium hover:text-rose-500 transition-colors uppercase tracking-widest">Events</Link>
        <Link to="/custom-order" className="text-sm font-medium hover:text-rose-500 transition-colors uppercase tracking-widest">Custom</Link>
        <Link to="/reviews" className="text-sm font-medium hover:text-rose-500 transition-colors uppercase tracking-widest">Reviews</Link>
      </div>

      {/* Action Section */}
      <div className="flex items-center gap-2">
        <div className="hidden sm:flex items-center gap-2 mr-4">
          <Link to="/login" className="btn btn-ghost btn-sm lowercase font-normal">Login</Link>
          <div className="h-4 w-[1px] bg-base-300 mx-2"></div>
          <Link to="/signup" className="btn btn-primary btn-sm rounded-full px-6 bg-neutral border-none text-white hover:bg-rose-600 transition-all shadow-sm">
            Signup
          </Link>
        </div>

        {/* Cart Icon */}
        <Link to="/cart" className="btn btn-ghost btn-circle relative">
          <div className="indicator">
            <FaShoppingCart size={20} className="text-neutral-600" />
            <span className="badge badge-sm border-none bg-rose-500 text-white indicator-item">2</span>
          </div>
        </Link>
      </div>
    </nav>
  );
}