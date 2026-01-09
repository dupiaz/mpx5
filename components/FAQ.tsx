
import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ: React.FC = () => {
  const faqs = [
    {
      q: "Tại sao MPX lại được coi là trung tâm của thị trường Web3?",
      a: "Bởi vì MPX không chỉ là token đầu tư, nó là nhiên liệu vận hành MetaPass Super App - ứng dụng giải quyết triệt để rào cản về phí gas, sự phức tạp của đa chuỗi và tính bảo mật, giúp hàng tỷ người dùng phổ thông tiếp cận Web3 chỉ với một chạm."
    },
    {
      q: "Dự án đã được kiểm toán an toàn chưa?",
      a: "Hoàn toàn rồi! MetaPass đã vượt qua bài kiểm tra bảo mật khắt khe từ CertiK - đơn vị kiểm toán hàng đầu thế giới. Bạn có thể tra cứu chứng chỉ này trực tiếp trên trang chủ của CertiK để yên tâm về tài sản của mình."
    },
    {
      q: "Cơ chế đốt token hoạt động như thế nào?",
      a: "Chúng tôi áp dụng mô hình giảm phát thực thụ. Một phần đáng kể phí giao dịch từ người dùng trên toàn cầu và doanh thu từ mảng GameFi sẽ được trích ra để mua lại MPX trên thị trường và tiêu hủy vĩnh viễn, làm giảm nguồn cung và đẩy giá trị token lên cao."
    },
    {
      q: "Sau sàn LBank, MPX sẽ list những sàn nào tiếp theo?",
      a: "LBank chỉ là bước khởi đầu trong lộ trình tiến ra toàn cầu. Đội ngũ đang trong quá trình đàm phán tích cực với các sàn Tier 1 như Gate.io, Bybit và hướng tới mục tiêu cao nhất là Binance trong tương lai gần khi hệ sinh thái đạt cột mốc người dùng đề ra."
    },
    {
      q: "Làm sao để tôi có thể bắt đầu ngay bây giờ?",
      a: "Bạn chỉ cần đăng ký tài khoản LBank, nạp USDT và mua MPX. Sau đó, hãy tải App MetaPass để bắt đầu Staking và nhận lợi nhuận kép ngay hôm nay."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-black">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-extrabold font-montserrat mb-12 text-center uppercase">
          GIẢI MÃ THỰC TẾ <br/>
          <span className="text-cyan-400">TRƯỚC KHI BẮT ĐẦU</span>
        </h2>
        
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-slate-800 rounded-2xl overflow-hidden transition-all duration-300 hover:border-cyan-500/20">
              <button 
                className={`w-full p-6 text-left flex justify-between items-center transition-colors ${openIndex === i ? 'bg-slate-900' : 'bg-slate-900/50 hover:bg-slate-900'}`}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className={`font-bold text-lg ${openIndex === i ? 'text-cyan-400' : 'text-white'}`}>{faq.q}</span>
                {openIndex === i ? <ChevronUp className="text-cyan-400" /> : <ChevronDown className="text-slate-500" />}
              </button>
              {openIndex === i && (
                <div className="p-6 bg-slate-900/20 text-slate-400 leading-relaxed border-t border-slate-800 animate-fadeIn">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
