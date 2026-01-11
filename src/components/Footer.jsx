import { Link } from "react-router-dom";
import { MdLocalFlorist } from "react-icons/md";
import { FaInstagram, FaFacebookF, FaPinterestP } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-rose-100 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <MdLocalFlorist className="text-rose-500 text-2xl" />
              <span className="text-2xl font-serif font-bold tracking-tight text-neutral-800">
                Blossom
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Crafting hand-picked seasonal bouquets that speak louder than words. Delivered fresh from the meadow to your doorstep.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-9 h-9 rounded-full bg-rose-50 flex items-center justify-center text-rose-500 hover:bg-rose-500 hover:text-white transition-all">
                <FaInstagram size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-rose-50 flex items-center justify-center text-rose-500 hover:bg-rose-500 hover:text-white transition-all">
                <FaFacebookF size={14} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-rose-50 flex items-center justify-center text-rose-500 hover:bg-rose-500 hover:text-white transition-all">
                <FaPinterestP size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-neutral-800 mb-6 uppercase tracking-widest text-xs">Collections</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><Link to="/bouquets" className="hover:text-rose-500 transition-colors">Seasonal Bouquets</Link></li>
              <li><Link to="/events" className="hover:text-rose-500 transition-colors">Event Florals</Link></li>
              <li><Link to="/custom-order" className="hover:text-rose-500 transition-colors">Custom Arrangements</Link></li>
              <li><Link to="/reviews" className="hover:text-rose-500 transition-colors">Customer Stories</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-serif font-bold text-neutral-800 mb-6 uppercase tracking-widest text-xs">Customer Care</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><Link to="/shipping" className="hover:text-rose-500 transition-colors">Shipping Policy</Link></li>
              <li><Link to="/care" className="hover:text-rose-500 transition-colors">Flower Care Guide</Link></li>
              <li><Link to="/faq" className="hover:text-rose-500 transition-colors">Common Questions</Link></li>
              <li><Link to="/contact" className="hover:text-rose-500 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Newsletter / Contact info */}
          <div>
            <h4 className="font-serif font-bold text-neutral-800 mb-6 uppercase tracking-widest text-xs">Visit Our Studio</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li className="italic">Panadura, Western Province,<br /> Sri Lanka</li>
              <li className="font-medium text-neutral-800 underline decoration-rose-200">hello@blossom.com</li>
              <li className="text-xs tracking-tighter">+94 77 123 4567</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-rose-50 pt-8 flex flex-col md:row justify-between items-center gap-4">
          <p className="text-[10px] text-gray-400 uppercase tracking-widest">
            © 2025 Blossom Luxury Florals. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-[10px] text-gray-400 uppercase tracking-widest">
            <Link to="/privacy" className="hover:text-neutral-800">Privacy</Link>
            <Link to="/terms" className="hover:text-neutral-800">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}