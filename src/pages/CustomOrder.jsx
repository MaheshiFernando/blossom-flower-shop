import { sendCustomOrderEmail } from "../services/emailService";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function CustomOrder() {
  const handleSubmit = (e) => {
    e.preventDefault();

    sendCustomOrderEmail(e.target)
      .then(() => {
        toast.success("Your floral request has been sent! 🌸");
        e.target.reset();
      })
      .catch((error) => {
        console.error("Email Error:", error);
        toast.error("Failed to send request 😢");
      });
  };

  // Replace this URL with your actual Pinterest image link
  const decorativeImage = "https://i.pinimg.com/736x/17/46/69/174669ea9b5df8b99549e5d3bd3494b4.jpg";

  return (
    <div className="min-h-screen bg-[#FFFBFB] flex justify-center items-center px-6 py-16">
      <ToastContainer position="top-center" />
      
      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 bg-white rounded-[3rem] shadow-2xl shadow-rose-100 border border-rose-50 overflow-hidden">
        
        {/* Left Side: Image + Info */}
        <div className="relative p-12 flex flex-col justify-end min-h-[400px] lg:min-h-full">
          {/* Background Image with Overlay */}
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-110"
            style={{ backgroundImage: `url(${decorativeImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-rose-900/80 via-rose-900/20 to-transparent" />

          {/* Text Content over Image */}
          <div className="relative z-10 text-white">
            <span className="text-rose-200 font-bold tracking-widest uppercase text-xs mb-2 block">Bespoke Blooms</span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold italic leading-tight mb-4">
              Design Your <br /> Dream Bouquet
            </h1>
            <p className="text-rose-50/80 leading-relaxed mb-2 max-w-sm">
              Tell us about your vision. Our florists will curate a unique arrangement 
              tailored specifically to your style.
            </p>
          </div>
        </div>

        {/* Right Side: The Form */}
        <div className="p-8 md:p-12 lg:p-16 bg-white">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-rose-300 uppercase ml-1">Full Name</label>
              <input 
                type="text" 
                name="name" 
                placeholder="Maheshi Fernando" 
                className="input w-full bg-rose-50/30 border-rose-100 rounded-2xl focus:outline-rose-300 transition-all" 
                required 
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-rose-300 uppercase ml-1">Email Address</label>
              <input 
                type="email" 
                name="email" 
                placeholder="maheshi@example.com" 
                className="input w-full bg-rose-50/30 border-rose-100 rounded-2xl focus:outline-rose-300" 
                required 
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-rose-300 uppercase ml-1">Occasion</label>
                <select name="event" className="select w-full bg-rose-50/30 border-rose-100 rounded-2xl">
                  <option>Birthday</option>
                  <option>Wedding</option>
                  <option>Anniversary</option>
                  <option>Special Moment</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-rose-300 uppercase ml-1">Budget</label>
                <input 
                  type="text" 
                  name="budget" 
                  placeholder="$50 - $100" 
                  className="input w-full bg-rose-50/30 border-rose-100 rounded-2xl" 
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-rose-300 uppercase ml-1">Your Vision</label>
              <textarea 
                name="message" 
                placeholder="Preferred flowers or colors..." 
                className="textarea w-full bg-rose-50/30 border-rose-100 rounded-2xl h-24" 
                required 
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-rose-300 uppercase ml-1">Inspiration</label>
              <input 
                type="file" 
                name="image" 
                className="file-input file-input-bordered w-full bg-white border-rose-100 rounded-2xl file:bg-rose-100 file:text-rose-600 file:border-none" 
              />
            </div>

            <button className="btn btn-primary w-full rounded-full h-14 bg-neutral border-none text-white hover:bg-rose-600 shadow-lg transition-all duration-300 uppercase tracking-widest text-xs mt-4">
              Send Request 🌸
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}