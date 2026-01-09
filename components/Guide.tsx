
import React from 'react';

const Guide: React.FC = () => {
  const steps = [
    {
      num: "01",
      title: "Mở Lối Vào",
      desc: "Đăng ký tài khoản sàn LBank (Nhanh chóng & Bảo mật).",
      btn: "ĐĂNG KÝ TẠI ĐÂY",
      link: "https://www.lbank.com/trade/mpx_usdt?via=dupiaz"
    },
    {
      num: "02",
      title: "Nạp Nhiên Liệu",
      desc: "Nạp USDT vào ví LBank (Hỗ trợ P2P bằng VND hoặc chuyển ví).",
      btn: "",
      link: ""
    },
    {
      num: "03",
      title: "Kích Hoạt Vị Thế",
      desc: "Tìm cặp MPX/USDT trên thị trường Giao ngay và nhấn MUA (BUY).",
      btn: "GIAO DỊCH NGAY",
      link: "https://www.lbank.com/trade/mpx_usdt?via=dupiaz"
    }
  ];

  return (
    <section className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-extrabold font-montserrat mb-16 text-center uppercase">
          SỞ HỮU MPX TRONG TẦM TAY <br/>
          <span className="text-cyan-400">CHỈ VỚI 3 BƯỚC ĐƠN GIẢN</span>
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <div key={i} className="relative p-10 bg-black rounded-[40px] border border-slate-800 flex flex-col items-center text-center">
              <div className="absolute top-0 right-10 -translate-y-1/2 text-8xl font-black text-slate-800/30 font-montserrat">{s.num}</div>
              <h3 className="text-2xl font-bold mb-4 mt-4">{s.title}</h3>
              <p className="text-slate-400 mb-8">{s.desc}</p>
              <div className="mt-auto w-full">
                {s.btn && (
                  <a 
                    href={s.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full bg-cyan-600/10 border border-cyan-500/50 hover:bg-cyan-600/20 text-cyan-400 py-3 rounded-xl font-bold transition-all inline-block text-center"
                  >
                    {s.btn}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
            <p className="text-slate-400 mb-4">Cần hỗ trợ kỹ thuật? Đội ngũ túc trực 24/7</p>
            <a 
              href="https://t.me/metapasschat" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-[#229ED9] hover:bg-[#1c83b8] text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 mx-auto w-fit"
            >
                THAM GIA TELEGRAM
            </a>
        </div>
      </div>
    </section>
  );
};

export default Guide;
