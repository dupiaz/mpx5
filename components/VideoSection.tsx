
import React, { useState } from 'react';
import { Play } from 'lucide-react';

const VideoSection: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoId = "_nnf-8IboFU";

  // Hàm xử lý việc phát video để đảm bảo tính ổn định
  const handlePlay = () => {
    setIsPlaying(true);
  };

  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Hiệu ứng ánh sáng nền */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-cyan-600/10 rounded-full blur-[120px]"></div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 rounded-full blur-[80px]"></div>
      
      <div className="max-w-6xl mx-auto px-4 relative z-10 text-center">
        <div className="mb-12">
          <div className="inline-block py-1 px-4 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-400 text-sm font-bold mb-4 tracking-widest uppercase">
            Official Presentation
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold font-montserrat mb-6 uppercase tracking-tight">
            TẬN MẮT CHỨNG KIẾN <br/>
            <span className="text-gradient-cyan">SỨC MẠNH CỦA SIÊU ỨNG DỤNG</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Khám phá cách MetaPass định nghĩa lại tương lai của tài sản số. Giải pháp "Một chạm" giúp bạn làm chủ Web3 chỉ trong 2 phút.
          </p>
        </div>

        <div className="relative group mx-auto max-w-4xl">
          {/* Khung viền Neon đa tầng */}
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-blue-600 to-cyan-400 rounded-3xl blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
          
          <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 bg-black shadow-2xl shadow-cyan-500/20">
            {!isPlaying ? (
              /* Video Facade: Ảnh bìa và nút Play giả lập để kích thích click */
              <div 
                className="relative w-full h-full cursor-pointer overflow-hidden"
                onClick={handlePlay}
              >
                <img 
                  src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`} 
                  alt="MetaPass Video Cover" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-70"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                
                {/* Nút Play khổng lồ với hiệu ứng Glow */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 bg-cyan-500 rounded-full blur-2xl opacity-40 animate-pulse"></div>
                    <div className="relative w-20 h-20 md:w-28 md:h-28 bg-white/10 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:border-cyan-400">
                      <Play className="w-10 h-10 md:w-14 md:h-14 fill-current ml-2" />
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-8 left-0 right-0 text-center px-4">
                    <p className="text-white font-bold text-lg md:text-xl tracking-wide drop-shadow-lg uppercase">
                        NHẤN ĐỂ KHÁM PHÁ METAPASS NGAY
                    </p>
                </div>
              </div>
            ) : (
              /* Iframe thực sự - Đã tối ưu hóa tham số để tránh lỗi 153 */
              <iframe 
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1`} 
                title="MetaPass Project Introduction"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            )}
          </div>
          
          {/* Badge thông tin dưới Video */}
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
                { label: "Công nghệ", val: "AI Smart Routing" },
                { label: "Trải nghiệm", val: "One-Click Trading" },
                { label: "An toàn", val: "Audit by CertiK" },
                { label: "Tầm nhìn", val: "Mass Adoption" }
            ].map((item, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/50 backdrop-blur-sm hover:border-cyan-500/30 transition-colors group/item">
                    <p className="text-cyan-400 font-bold text-xs uppercase mb-1 tracking-widest group-hover/item:text-cyan-300 transition-colors">{item.label}</p>
                    <p className="text-white text-sm font-medium">{item.val}</p>
                </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
