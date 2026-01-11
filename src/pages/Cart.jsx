import { useCartStore } from "../store/useCartStore";
import { Link } from "react-router-dom";
import { FaTrash, FaMinus, FaPlus, FaArrowLeft } from "react-icons/fa";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity } = useCartStore();
  
  const subtotal = cart.reduce((acc, item) => acc + item.price * (item.quantity || 1), 0);
  const shipping = cart.length > 0 ? 12.00 : 0;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-[#FFFBFB] px-6 py-16 md:py-24">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-neutral-800 italic">Your Basket</h1>
            <p className="text-rose-400 mt-2 font-medium">{cart.length} Beautiful Items</p>
          </div>
          <Link to="/bouquets" className="hidden md:flex items-center gap-2 text-sm text-gray-500 hover:text-rose-500 transition-colors">
            <FaArrowLeft size={12} /> Continue Shopping
          </Link>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* --- Item List --- */}
          <div className="lg:col-span-2 space-y-6">
            {cart.length === 0 ? (
              <div className="text-center py-32 bg-white rounded-[3rem] border border-dashed border-rose-200">
                <div className="text-5xl mb-4">🌸</div>
                <h2 className="text-2xl font-serif text-neutral-800 mb-2">Your basket is empty</h2>
                <p className="text-gray-400 mb-8">Add some blooms to make your day brighter.</p>
                <Link to="/bouquets" className="btn btn-primary rounded-full px-10 bg-neutral border-none text-white hover:bg-rose-600 shadow-xl">
                  Shop Collections
                </Link>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="flex flex-col sm:flex-row items-center gap-6 bg-white p-6 rounded-[2rem] border border-rose-50 shadow-sm hover:shadow-md transition-shadow">
                  <img src={item.image} className="h-28 w-28 object-cover rounded-2xl shadow-inner" alt={item.name} />
                  
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="font-serif font-bold text-xl text-neutral-800">{item.name}</h3>
                    <p className="text-rose-500 font-bold mt-1">${item.price}</p>
                  </div>

                  <div className="flex items-center gap-4 bg-rose-50 rounded-full px-4 py-2">
                    <button 
                      onClick={() => updateQuantity(item.id, (item.quantity || 1) - 1)}
                      className="text-rose-500 hover:scale-125 transition-transform"
                    >
                      <FaMinus size={12} />
                    </button>
                    <span className="font-bold text-neutral-700 min-w-[20px] text-center">{item.quantity || 1}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, (item.quantity || 1) + 1)}
                      className="text-rose-500 hover:scale-125 transition-transform"
                    >
                      <FaPlus size={12} />
                    </button>
                  </div>

                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="btn btn-ghost btn-circle text-gray-300 hover:text-red-400"
                  >
                    <FaTrash size={18} />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* --- Order Summary --- */}
          <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-rose-100 border border-rose-50 h-fit sticky top-24">
            <h2 className="text-2xl font-serif font-bold mb-8 text-neutral-800">Summary</h2>
            <div className="space-y-4 text-sm mb-8">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Delivery</span>
                <span>${shipping.toFixed(2)}</span>
              </div>
              <div className="border-t border-rose-50 pt-6 flex justify-between font-bold text-xl text-neutral-800">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            
            <Link 
              to={cart.length > 0 ? "/checkout" : "#"} 
              className={`btn btn-primary w-full rounded-full h-14 border-none text-white transition-all shadow-lg ${
                cart.length > 0 ? "bg-neutral hover:bg-rose-600 shadow-rose-100" : "bg-gray-200 cursor-not-allowed"
              }`}
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}