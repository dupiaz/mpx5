
import React from 'react';
import { ShieldCheck, UserCheck, Globe, Star } from 'lucide-react';

const SocialProof: React.FC = () => {
  const proofs = [
    { icon: <Globe />, title: "LBANK GLOBAL", subtitle: "Top 10 sàn giao dịch thế giới" },
    { icon: <ShieldCheck />, title: "CERTIK AUDITED", subtitle: "Chứng chỉ bảo mật cao nhất" },
    { icon: <UserCheck />, title: "RUPE S. VANCE", subtitle: "Chuyên gia Fintech 15 năm" },
    { icon: <Star />, title: "TOP TRENDING", subtitle: "Trên CoinMarketCap & DexTools" }
  ];

  return (
    <section className="py-24 bg-black border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold font-montserrat mb-4 uppercase">MINH BẠCH - AN TOÀN - UY TÍN</h2>
          <p className="text-2xl text-cyan-400 font-bold uppercase tracking-widest">TIÊU CHUẨN VÀNG CỦA THỊ TRƯỜNG</p>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {proofs.map((p, i) => (
            <div key={i} className="flex flex-col items-center text-center p-8 border border-slate-800 rounded-[32px] bg-gradient-to-b from-slate-900/50 to-transparent hover:border-cyan-500/30 transition-all">
              <div className="w-20 h-20 bg-cyan-500/5 rounded-full flex items-center justify-center text-cyan-400 mb-6 border border-cyan-500/10 shadow-[0_0_20px_rgba(34,211,238,0.1)]">
                {React.cloneElement(p.icon as React.ReactElement, { className: "w-10 h-10" })}
              </div>
              <h4 className="font-bold text-xl mb-2 text-white">{p.title}</h4>
              <p className="text-slate-500 text-sm font-medium">{p.subtitle}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-20 flex flex-wrap gap-12 items-center justify-center opacity-40 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 duration-500">
             <div className="text-3xl font-black text-white tracking-tighter">CERTIK</div>
             <div className="text-3xl font-black text-white tracking-tighter">LBANK</div>
             <div className="text-3xl font-black text-white tracking-tighter">COINMARKETCAP</div>
             <div className="text-3xl font-black text-white tracking-tighter">COINGECKO</div>
             <div className="text-3xl font-black text-white tracking-tighter">BINANCE <span className="text-xs font-normal opacity-50">TRACKING</span></div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
