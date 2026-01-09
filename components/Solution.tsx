
import React from 'react';
import { Zap, BrainCircuit, ShieldCheck, MousePointerClick } from 'lucide-react';

const Solution: React.FC = () => {
  const features = [
    {
      title: 'AI Smart Routing - Tối Ưu Lợi Nhuận',
      desc: "Lõi AI tiên tiến tự động phân tích hàng nghìn sàn DEX để tìm lộ trình swap rẻ nhất, trượt giá thấp nhất và tốc độ nhanh nhất cho bạn.",
      icon: <BrainCircuit className="w-10 h-10" />
    },
    {
      title: 'Bảo Mật Đa Tầng "Pháo Đài CertiK"',
      desc: "Tích hợp AI Security quét mã độc Smart Contract theo thời gian thực. Cảnh báo và chặn đứng các giao dịch đến địa chỉ ví lừa đảo (Scam/Phishing).",
      icon: <ShieldCheck className="w-10 h-10" />
    },
    {
      title: 'Trải Nghiệm "One-Click" Web3',
      desc: "Loại bỏ hoàn toàn sự phức tạp. Không cần hiểu về Gas Fee, không cần cài đặt mạng lưới thủ công. MetaPass giúp bất kỳ ai cũng có thể làm chủ Web3 chỉ sau 30 giây.",
      icon: <MousePointerClick className="w-10 h-10" />
    }
  ];

  return (
    <section className="py-24 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-extrabold font-montserrat mb-6 uppercase">
            CÔNG NGHỆ ĐỘT PHÁ <br/>
            <span className="text-cyan-400">XÓA BỎ MỌI RÀO CẢN</span> PHỔ CẬP
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            MetaPass định nghĩa lại cách con người tương tác với Blockchain: Đơn giản như nhắn tin, an toàn như pháo đại.
          </p>
        </div>

        <div className="space-y-20">
          {features.map((f, i) => (
            <div key={i} className={`flex flex-col md:flex-row items-center gap-12 ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
              <div className="flex-1 w-full">
                <div className="relative group">
                  <div className="absolute inset-0 bg-cyan-500/10 rounded-[40px] blur-3xl group-hover:bg-cyan-500/20 transition-all"></div>
                  <img 
                    src={`https://picsum.photos/seed/techv3${i}/800/600`} 
                    alt={f.title} 
                    className="relative z-10 w-full rounded-[40px] shadow-2xl border border-white/5 transition-transform duration-500 group-hover:scale-[1.02]" 
                  />
                </div>
              </div>
              <div className="flex-1 text-left">
                <div className="w-16 h-16 bg-cyan-500/10 rounded-2xl flex items-center justify-center text-cyan-400 mb-6 border border-cyan-500/30 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
                  {f.icon}
                </div>
                <h3 className="text-3xl font-bold font-montserrat mb-6 text-white">{f.title}</h3>
                <p className="text-lg text-slate-400 leading-relaxed mb-8">
                  {f.desc}
                </p>
                <a href="#" className="inline-flex items-center gap-4 text-cyan-400 font-bold hover:gap-6 transition-all group/link">
                  <span className="w-12 h-[2px] bg-cyan-400 group-hover/link:w-16 transition-all"></span>
                  XEM CHI TIẾT CÔNG NGHỆ
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solution;
