
import React from 'react';

const MarketTiming: React.FC = () => {
  return (
    <section className="py-24 bg-black">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-5xl font-extrabold font-montserrat mb-8 uppercase leading-tight">
          LỊCH SỬ ĐANG LẶP LẠI: <br/>
          BẠN SẼ NẮM BẮT HAY LẠI ĐỂ <br/>
          <span className="text-orange-500 underline decoration-2 underline-offset-8">SỰ HỐI TIẾC</span> ÁM ẢNH?
        </h2>
        
        <p className="text-xl text-slate-400 mb-12">
          Bạn đã bỏ lỡ Bitcoin 2013? Bỏ lỡ BNB 2017? Đừng để lỡ MPX 2026.
        </p>

        <div className="relative p-8 rounded-4xl bg-slate-900/40 border border-slate-800 mb-16 overflow-hidden">
          {/* S-Curve Illustration Placeholder */}
          <div className="h-64 md:h-96 w-full relative">
            <svg viewBox="0 0 1000 400" className="w-full h-full stroke-cyan-500/30 fill-none stroke-[3]">
                <path d="M0,350 Q200,350 400,300 T600,100 T1000,50" />
                <path d="M0,350 Q200,350 400,300 T600,100 T1000,50" className="stroke-cyan-400 stroke-[5] glow-cyan" style={{ strokeDasharray: 1000, strokeDashoffset: 600 }} />
                <circle cx="450" cy="250" r="10" className="fill-red-500 animate-ping" />
                <circle cx="450" cy="250" r="8" className="fill-red-500" />
            </svg>
            <div className="absolute top-[65%] left-[45%] bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full animate-bounce">
                YOU ARE HERE (2026)
            </div>
            
            <div className="absolute bottom-4 left-10 text-slate-500 text-sm">Giai đoạn tích lũy</div>
            <div className="absolute top-10 right-10 text-slate-500 text-sm">Moon Mission</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 text-left">
          <div className="bg-slate-900/60 p-8 rounded-2xl border-l-4 border-orange-500">
            <h4 className="text-xl font-bold mb-3 uppercase">1. Buy the Rumor</h4>
            <p className="text-slate-400">Hệ sinh thái GameFi CHƯA ra mắt hoàn toàn. Đây là mức giá vàng trước khi cơn sóng hàng triệu người chơi đổ bộ vào giữa năm 2026.</p>
          </div>
          <div className="bg-slate-900/60 p-8 rounded-2xl border-l-4 border-cyan-500">
            <h4 className="text-xl font-bold mb-3 uppercase">2. Listing Impact</h4>
            <p className="text-slate-400">MPX vừa list sàn LBank. Đây là giai đoạn tích lũy trước khi bước vào pha tăng trưởng dựng đứng theo cấp số nhân.</p>
          </div>
        </div>

        <blockquote className="mt-16 text-3xl font-light italic text-slate-300 font-montserrat">
          "Thời điểm tốt nhất để trồng một cái cây là 20 năm trước. <br/>
          <span className="text-cyan-400 font-bold">Thời điểm tốt thứ nhì là NGAY BÂY GIỜ.</span>"
        </blockquote>
      </div>
    </section>
  );
};

export default MarketTiming;
