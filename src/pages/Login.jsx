import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-[#FFFBFB] px-6">
      <div className="max-w-md w-full bg-white p-10 rounded-[2.5rem] shadow-xl shadow-rose-100 border border-rose-50">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-serif font-bold text-neutral-800">Welcome Back</h1>
          <p className="text-gray-400 text-sm mt-2 font-light">Enter your details to visit your garden</p>
        </div>
        
        <form className="space-y-4">
          <input type="email" placeholder="Email Address" className="input w-full bg-rose-50/50 border-rose-100 rounded-xl focus:outline-rose-300" />
          <input type="password" placeholder="Password" className="input w-full bg-rose-50/50 border-rose-100 rounded-xl focus:outline-rose-300" />
          
          <button className="btn btn-primary w-full rounded-full bg-neutral border-none text-white hover:bg-rose-600 mt-4 shadow-lg shadow-rose-100">
            Sign In
          </button>
        </form>

        <p className="text-center mt-8 text-sm text-gray-500">
          New to Blossom? <Link to="/signup" className="text-rose-500 font-bold hover:underline">Create Account</Link>
        </p>
      </div>
    </div>
  );
}