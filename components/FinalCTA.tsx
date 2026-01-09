
import React from 'react';

const FinalCTA: React.FC = () => {
  return (
    <section className="py-32 relative bg-cyber text-center overflow-hidden">
      {/* Light effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px]"></div>
      
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <h2 className="text-4xl md:text-6xl font-extrabold font-montserrat mb-8 uppercase leading-tight">
          CHUYẾN TÀU ĐẾN TƯƠNG LAI <br/>
          <span className="text-orange-500">SẮP RỜI BẾN.</span> <br/>
          BẠN SẼ BƯỚC LÊN HAY ĐỨNG DƯỚI SÂN GA?
        </h2>
        
        <p className="text-xl md:text-2xl text-slate-300 mb-12">
          Bạn có 2 lựa chọn: 1. Quay về cuộc sống cũ và bỏ lỡ cơ hội đổi đời. <br/>
          <span className="font-bold text-white">2. Sở hữu vị thế người tiên phong ngay hôm nay.</span>
        </p>
        
        <div className="flex flex-col items-center gap-6">
          <a 
            href="https://www.lbank.com/trade/mpx_usdt?via=dupiaz" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-orange-600 hover:bg-orange-500 text-white px-12 py-6 rounded-2xl font-bold text-2xl transition-all glow-orange animate-shake uppercase tracking-tighter inline-block"
          >
            MUA MPX TRÊN LBANK NGAY BÂY GIỜ
          </a>
          
          <a 
            href="https://t.me/metapasschat" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-cyan-400 font-bold text-lg hover:underline underline-offset-8 transition-all"
          >
            THAM GIA CỘNG ĐỒNG TELEGRAM
          </a>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
