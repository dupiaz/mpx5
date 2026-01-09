
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-cyber">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[120px] -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[120px] -ml-48 -mb-48"></div>
      
      <div className="max-w-7xl mx-auto px-4 w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div className="text-left">
          <div className="inline-block py-1 px-3 bg-red-600/20 border border-red-600/50 rounded-full text-red-500 text-sm font-bold mb-6 animate-pulse">
            🔥 HOT NEWS: MPX Token chính thức Listing trên LBank - Cơn địa chấn Web3 2026!
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold font-montserrat leading-tight mb-6">
            MPX TOKEN & <br/>
            <span className="text-gradient-cyan">METAPASS SUPER APP</span>
          </h1>
          <p className="text-xl md:text-2xl font-bold text-cyan-100 mb-4">
            CỔNG KẾT NỐI TỶ ĐÔ - PHỔ CẬP WEB3 ĐẾN TỪNG NGƯỜI DÙNG PHỔ THÔNG
          </p>
          <p className="text-slate-400 text-lg mb-8 max-w-xl">
            Không chỉ là Ví. Đây là "Siêu ứng dụng" tích hợp AI thông minh, GameFi bom tấn & Mạng xã hội DeSoc. Giải pháp All-in-one duy nhất bạn cần để chinh phục kỷ nguyên số.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="https://www.lbank.com/trade/mpx_usdt?via=dupiaz" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-orange-600 hover:bg-orange-500 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all glow-orange hover:scale-105 active:scale-95 uppercase text-center"
            >
              Sở hữu MPX trên LBank ngay
            </a>
            <a 
              href="https://metapass.global/?via=dupiaz" 
              target="_blank" 
              rel="noopener noreferrer"
              className="border border-cyan-500/50 hover:bg-cyan-500/10 text-cyan-400 px-8 py-4 rounded-xl font-bold text-lg transition-all uppercase text-center"
            >
              Tải App MetaPass (Beta)
            </a>
          </div>
        </div>
        
        <div className="relative flex justify-center items-center">
          <div className="absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-cyan-500/5 rounded-full border border-cyan-500/10 animate-[spin_20s_linear_infinite]"></div>
          
          <div className="relative z-10 w-full max-w-[450px] transform rotate-3 hover:rotate-0 transition-all duration-700">
             <img 
                src="https://picsum.photos/seed/metapass_v2/800/800" 
                alt="MetaPass Super App" 
                className="rounded-3xl shadow-[0_0_50px_rgba(34,211,238,0.2)] border border-cyan-500/20"
              />
              <div className="absolute -bottom-6 -left-6 bg-slate-900 border border-cyan-500/30 p-4 rounded-2xl shadow-xl backdrop-blur-md">
                 <p className="text-xs text-cyan-400 font-bold mb-1">LIVE PRICE</p>
                 <p className="text-2xl font-black text-white">$MPX: <span className="text-green-400">+15.4%</span></p>
              </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
