
import React from 'react';

const Roadmap: React.FC = () => {
  const milestones = [
    {
      year: "2026",
      title: "GAMEFI & BURN EVENT",
      desc: "Kích hoạt chuỗi 5 game AAA. Bắt đầu cơ chế đốt MPX hàng tháng và chia sẻ doanh thu cho người dùng Staking.",
      active: true
    },
    {
      year: "2027",
      title: "DESOC & SOCIAL-TO-EARN",
      desc: "Ra mắt nền tảng mạng xã hội Web3. Người dùng kiếm MPX từ việc sáng tạo nội dung và tương tác trong cộng đồng.",
      active: false
    },
    {
      year: "2028",
      title: "GLOBAL ECO-EXPANSION",
      desc: "Tích hợp Launchpad và hệ thống thanh toán E-commerce toàn cầu. Đưa MPX trở thành đồng tiền phổ biến như tiền pháp định.",
      active: false
    }
  ];

  return (
    <section id="roadmap" className="py-24 bg-cyber">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-extrabold font-montserrat mb-20 text-center uppercase">
          LỘ TRÌNH CHINH PHỤC <br/>
          <span className="text-cyan-400 font-normal text-2xl tracking-widest block mt-4">XÂY DỰNG ĐẾ CHẾ WEB3 TOÀN CẦU</span>
        </h2>
        
        <div className="relative">
          <div className="absolute left-8 md:left-0 md:top-1/2 w-1 h-full md:w-full md:h-1 bg-slate-800 -translate-y-1/2"></div>
          
          <div className="grid md:grid-cols-3 gap-12 relative z-10">
            {milestones.map((m, i) => (
              <div key={i} className="pl-16 md:pl-0 md:pt-16 group">
                <div className={`absolute left-8 md:left-1/2 md:top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full border-4 border-black transition-all duration-500 ${m.active ? 'bg-cyan-400 shadow-[0_0_15px_#22d3ee]' : 'bg-slate-700'}`}></div>
                
                <div className={`bg-slate-900/80 p-8 rounded-3xl border ${m.active ? 'border-cyan-500/50 scale-105' : 'border-slate-800 opacity-60'} hover:opacity-100 transition-all`}>
                  <div className="text-cyan-400 font-black text-4xl mb-2">{m.year}</div>
                  <h4 className="text-xl font-bold mb-4 uppercase text-white">{m.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-20 text-center p-8 bg-gradient-to-r from-cyan-900/10 to-blue-900/10 border border-cyan-500/20 rounded-3xl max-w-2xl mx-auto">
          <p className="font-bold text-cyan-100 italic">
            "MetaPass không chỉ là một kế hoạch, đó là một lời hứa về một tương lai tài chính phi tập trung công bằng cho tất cả mọi người."
          </p>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
