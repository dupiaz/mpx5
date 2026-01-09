
import React from 'react';
import { ShieldAlert, Fuel, LayoutGrid } from 'lucide-react';

const Problem: React.FC = () => {
  const problems = [
    {
      icon: <ShieldAlert className="w-12 h-12 text-red-500" />,
      title: "Cú Click Chuột Trị Giá Ngàn Đô",
      desc: "Chỉ một giây sơ suất chuyển nhầm mạng, toàn bộ số tiền tiết kiệm của bạn sẽ 'bốc hơi' vĩnh viễn. Không ai hỗ trợ, không thể hoàn tác."
    },
    {
      icon: <Fuel className="w-12 h-12 text-orange-500" />,
      title: "Có Tiền Nhưng Không Thể Tiêu",
      desc: "Ví báo lỗi: 'Không đủ ETH làm phí Gas'. Dù có hàng nghìn đô USDT, bạn vẫn bất lực nhìn cơ hội trôi qua chỉ vì thiếu vài đô phí lẻ."
    },
    {
      icon: <LayoutGrid className="w-12 h-12 text-blue-500" />,
      title: "Chứng Phân Mảnh Rối Loạn",
      desc: "Phải cài hàng chục cái ví (Metamask, Phantom, Tonkeeper...). Điện thoại biến thành bãi rác ứng dụng, rủi ro mất ví tăng gấp 10 lần."
    }
  ];

  return (
    <section className="py-24 bg-slate-950 border-y border-red-900/10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold font-montserrat mb-6 uppercase tracking-tight">
            HÃY THÚ THẬT ĐI... BẠN CÓ ĐANG CẢM THẤY <br/>
            <span className="text-red-500">"BẤT LỰC"</span> TRƯỚC MA TRẬN WEB3?
          </h2>
          <p className="text-slate-400 text-lg max-w-3xl mx-auto">
            Tại sao công nghệ tương lai lại tồi tệ và rủi ro đến thế? Nếu bạn là người mới hay dân chơi lâu năm, chắc chắn bạn đã ít nhất một lần rơi vào 3 thảm cảnh này:
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((p, i) => (
            <div key={i} className="bg-gradient-to-b from-slate-900 to-black p-10 rounded-3xl border border-slate-800 hover:border-red-500/30 transition-all group">
              <div className="mb-6 transform group-hover:scale-110 transition-transform">{p.icon}</div>
              <h3 className="text-2xl font-bold font-montserrat mb-4 text-slate-100">{p.title}</h3>
              <p className="text-slate-400 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
        
        <p className="text-center mt-12 text-slate-500 italic text-xl">
          "Chẳng lẽ đây là 'Tương lai' mà chúng ta mong đợi sao? <span className="text-slate-300 font-bold">Không!</span> Đã đến lúc chấm dứt cơn ác mộng này."
        </p>
      </div>
    </section>
  );
};

export default Problem;
