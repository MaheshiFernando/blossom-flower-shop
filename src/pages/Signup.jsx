import { Link } from "react-router-dom";
import { FaUserPlus, FaLeaf } from "react-icons/fa";

export default function Signup() {
  return (
    <div className="min-h-screen bg-[#FFFBFB] flex items-center justify-center p-4 md:p-10">
      <div className="max-w-6xl w-full bg-white rounded-[3rem] shadow-2xl shadow-rose-100/50 flex flex-col md:flex-row overflow-hidden border border-rose-50">
        
        {/* Left Side: Brand Visual */}
        <div className="md:w-1/2 relative hidden md:block">
          <img 
            src="https://i.pinimg.com/736x/93/91/7c/93917cf51e06b56eb4c39d37b3cd6896.jpg" 
            alt="Floral Aesthetics" 
            className="h-full w-full object-cover"
          />
          {/* Subtle Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-rose-900/20 to-transparent backdrop-blur-[1px]"></div>
          
          <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center text-white">
            <div className="bg-white/20 backdrop-blur-md p-4 rounded-full mb-6">
              <FaLeaf className="text-white text-3xl" />
            </div>
            <h2 className="text-4xl font-serif italic font-bold mb-4">Grow with us</h2>
            <p className="text-rose-50 font-light max-w-xs leading-relaxed">
              Join the Blossom Society for exclusive early-access to seasonal collections and floral care tips.
            </p>
          </div>
        </div>

        {/* Right Side: Signup Form */}
        <div className="md:w-1/2 p-8 md:p-20">
          <div className="mb-12 text-center md:text-left">
            <span className="text-rose-500 uppercase tracking-[0.3em] text-[10px] font-bold">The Blossom Society</span>
            <h1 className="text-4xl font-serif font-bold text-neutral-800 mt-3">Create Account</h1>
            <p className="text-gray-400 text-sm mt-2 font-light">Let's start your floral journey.</p>
          </div>

          <form className="space-y-5">
            <div className="flex flex-col">
              <label className="text-[10px] uppercase tracking-widest text-gray-400 ml-1 mb-1 font-bold">Full Name</label>
              <input 
                type="text" 
                placeholder="Eleanor Rigby" 
                className="input w-full bg-rose-50/30 border-rose-100 rounded-xl focus:border-rose-300 focus:outline-none transition-all" 
              />
            </div>

            <div className="flex flex-col">
              <label className="text-[10px] uppercase tracking-widest text-gray-400 ml-1 mb-1 font-bold">Email Address</label>
              <input 
                type="email" 
                placeholder="eleanor@blooms.com" 
                className="input w-full bg-rose-50/30 border-rose-100 rounded-xl focus:border-rose-300 focus:outline-none transition-all" 
              />
            </div>

            <div className="flex flex-col">
              <label className="text-[10px] uppercase tracking-widest text-gray-400 ml-1 mb-1 font-bold">Password</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                className="input w-full bg-rose-50/30 border-rose-100 rounded-xl focus:border-rose-300 focus:outline-none transition-all" 
              />
            </div>
            
            <div className="flex items-center gap-2 py-2">
              <input type="checkbox" className="checkbox checkbox-xs checkbox-primary rounded-md border-rose-200" />
              <span className="text-[11px] text-gray-500 font-light">I agree to the Terms of Service and Privacy Policy</span>
            </div>

            <button className="btn btn-primary w-full rounded-full bg-neutral border-none text-white h-14 mt-4 hover:bg-rose-600 shadow-xl shadow-rose-200/50 transition-all flex items-center justify-center gap-3">
              <FaUserPlus size={16} /> Register Now
            </button>
          </form>

          <div className="mt-12 text-center border-t border-rose-50 pt-8">
            <p className="text-sm text-gray-500">
              Already have a garden? <Link to="/login" className="text-rose-500 font-bold hover:underline">Log In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}