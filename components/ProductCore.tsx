
import React from 'react';
import { Diamond, Wallet, Flame, Gamepad2 } from 'lucide-react';

const ProductCore: React.FC = () => {
  const usps = [
    {
      icon: <Diamond className="w-10 h-10 text-cyan-400" />,
      title: "Sự Khan Hiếm Tuyệt Đối",
      desc: "Tổng cung cực thấp chỉ 125 triệu MPX. Đây là lợi thế khổng lồ để đẩy giá trị mỗi token lên cao khi hệ sinh thái bùng nổ người dùng."
    },
    {
      icon: <Flame className="w-10 h-10 text-red-500" />,
      title: "Cơ Chế Đốt (Burn) Tự Động",
      desc: "Dùng 20% doanh thu toàn cầu để mua lại và tiêu hủy MPX. Nguồn cung giảm dần theo thời gian, tạo đà tăng giá không thể đảo ngược."
    },
    {
      icon: <Wallet className="w-10 h-10 text-green-400" />,
      title: "Revenue Sharing (Chia Lợi Nhuận)",
      desc: "Lần đầu tiên, người nắm giữ token được nhận chia sẻ trực tiếp lợi nhuận từ phí giao dịch và doanh thu hệ sinh thái. MPX là tài sản tạo dòng tiền."
    },
    {
      icon: <Gamepad2 className="w-10 h-10 text-orange-400" />,
      title: "Utility GameFi & DeSoc",
      desc: "Nhiên liệu duy nhất cho chuỗi 5 game độc quyền và nền tảng mạng xã hội phi tập trung. Hàng triệu người dùng sẽ 'khát' MPX để trải nghiệm."
    }
  ];

  return (
    <section className="py-24 bg-cyber relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold font-montserrat mb-6 uppercase">
            MPX TOKENOMICS: <span className="text-gradient-cyan">MÔ HÌNH DÒNG TIỀN</span> <br/>
            BỀN VỮNG CHO HOLDER
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto italic">
            "Chúng tôi không chỉ xây dựng một token tăng giá, chúng tôi xây dựng một nền kinh tế nơi nhà đầu tư là những cổ đông thực thụ."
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {usps.map((usp, i) => (
            <div key={i} className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 p-8 rounded-3xl hover:bg-slate-800/80 transition-all border-t-cyan-500/30 group">
              <div className="mb-6 transform group-hover:rotate-12 transition-transform">{usp.icon}</div>
              <h3 className="text-xl font-bold font-montserrat mb-4">{usp.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{usp.desc}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 flex flex-wrap justify-center gap-6">
          <div className="flex items-center gap-4 bg-slate-900 px-6 py-4 rounded-2xl border border-slate-800">
             <div className="text-cyan-400 font-black text-2xl">125M</div>
             <div className="text-xs text-slate-500 uppercase font-bold">Total Supply</div>
          </div>
          <div className="flex items-center gap-4 bg-slate-900 px-6 py-4 rounded-2xl border border-slate-800">
             <div className="text-green-400 font-black text-2xl">REVENUE</div>
             <div className="text-xs text-slate-500 uppercase font-bold">Sharing Enabled</div>
          </div>
          <div className="flex items-center gap-4 bg-slate-900 px-6 py-4 rounded-2xl border border-slate-800">
             <div className="text-red-500 font-black text-2xl">DEFLATIONARY</div>
             <div className="text-xs text-slate-500 uppercase font-bold">Burn Protocol</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductCore;
