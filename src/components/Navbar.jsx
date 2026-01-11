import { useState } from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import { MdLocalFlorist } from "react-icons/md"; 
import { useCartStore } from "../store/useCartStore";

export default function Navbar() {
  const { cart } = useCartStore();
  const cartCount = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);

  const [menuOpen, setMenuOpen] = useState(false); // state for mobile menu

  return (
    <nav className="bg-base-100/90 backdrop-blur-lg sticky top-0 z-50 border-b border-rose-100 px-4 md:px-10">
      <div className="flex items-center justify-between h-16">
        {/* Logo */}
        <Link 
          to="/" 
          className="flex items-center gap-3 transition-transform active:scale-95"
        >
          <div className="bg-rose-50 p-2 rounded-2xl border border-rose-100">
            <MdLocalFlorist className="text-rose-500 text-3xl" />
          </div>
          <span className="text-2xl font-serif font-bold tracking-tight text-neutral-700">
            Blossom
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-6">
          <Link to="/bouquets" className="text-sm font-medium hover:text-rose-500 transition-colors uppercase tracking-widest">Shop</Link>
          <Link to="/events" className="text-sm font-medium hover:text-rose-500 transition-colors uppercase tracking-widest">Events</Link>
          <Link to="/custom-order" className="text-sm font-medium hover:text-rose-500 transition-colors uppercase tracking-widest">Custom</Link>
          <Link to="/reviews" className="text-sm font-medium hover:text-rose-500 transition-colors uppercase tracking-widest">Reviews</Link>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Login/Signup - Desktop Only */}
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
              {cartCount > 0 && (
                <span className="badge badge-sm border-none bg-rose-500 text-white indicator-item">
                  {cartCount}
                </span>
              )}
            </div>
          </Link>

          {/* Hamburger Icon - Mobile Only */}
          <button 
            className="lg:hidden ml-2 text-neutral-700 focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white shadow-md rounded-b-xl mt-2 py-4 px-6 space-y-4 absolute left-0 w-full z-40">
          <Link to="/bouquets" className="block text-neutral-800 font-medium">Shop</Link>
          <Link to="/events" className="block text-neutral-800 font-medium">Events</Link>
          <Link to="/custom-order" className="block text-neutral-800 font-medium">Custom</Link>
          <Link to="/reviews" className="block text-neutral-800 font-medium">Reviews</Link>
          <div className="border-t border-rose-100 mt-2 pt-2 flex flex-col gap-2">
            <Link to="/login" className="btn btn-ghost btn-sm lowercase font-normal w-full text-center">Login</Link>
            <Link to="/signup" className="btn btn-primary btn-sm rounded-full w-full bg-neutral border-none text-white hover:bg-rose-600 transition-all shadow-sm text-center">
              Signup
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
