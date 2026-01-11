export default function Checkout() {
  return (
    <div className="min-h-screen bg-[#FFFBFB] px-6 py-16">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        {/* Shipping Form */}
        <div>
          <h2 className="text-3xl font-serif font-bold mb-8">Shipping Details</h2>
          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="First Name" className="input bg-white border-rose-100 rounded-xl w-full" />
              <input type="text" placeholder="Last Name" className="input bg-white border-rose-100 rounded-xl w-full" />
            </div>
            <input type="text" placeholder="Street Address" className="input bg-white border-rose-100 rounded-xl w-full" />
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="City" className="input bg-white border-rose-100 rounded-xl w-full" />
              <input type="text" placeholder="ZIP Code" className="input bg-white border-rose-100 rounded-xl w-full" />
            </div>
            
            <h2 className="text-2xl font-serif font-bold mt-10 mb-6">Payment</h2>
            <div className="p-4 border border-rose-200 rounded-2xl bg-rose-50/30">
              <p className="text-xs text-rose-400 font-bold uppercase tracking-widest mb-4">Secure Credit Card</p>
              <input type="text" placeholder="Card Number" className="input bg-white border-rose-100 rounded-xl w-full mb-3" />
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="MM/YY" className="input bg-white border-rose-100 rounded-xl w-full" />
                <input type="text" placeholder="CVC" className="input bg-white border-rose-100 rounded-xl w-full" />
              </div>
            </div>
          </form>
        </div>

        {/* Final Confirmation Panel */}
        <div className="bg-neutral-900 rounded-[3rem] p-10 text-white h-fit self-start sticky top-24">
          <h3 className="text-xl font-serif italic text-rose-200 mb-6">Your Bloom Summary</h3>
          <div className="space-y-4 opacity-80 text-sm">
             <div className="flex justify-between"><span>Midnight Rose x 1</span><span>$59.99</span></div>
             <div className="flex justify-between"><span>Shipping</span><span>$12.00</span></div>
             <div className="h-[1px] bg-white/10 my-4"></div>
             <div className="flex justify-between text-xl font-serif text-white">
               <span>Total to Pay</span><span>$71.99</span>
             </div>
          </div>
          <button className="btn btn-primary w-full mt-10 rounded-full bg-rose-500 border-none hover:bg-rose-400 text-white h-14 uppercase tracking-widest text-xs">
            Complete Order 🌸
          </button>
          <p className="text-[10px] text-center mt-6 text-white/40">Secure Encrypted Transaction</p>
        </div>
      </div>
    </div>
  );
}