
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-16 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div>
            <a href="https://metapass.global/?via=dupiaz" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 mb-6 group w-fit">
              <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-600 rounded flex items-center justify-center font-bold text-white transition-transform group-hover:scale-110">M</div>
              <span className="text-xl font-bold tracking-tighter font-montserrat">METAPASS</span>
            </a>
            <p className="text-slate-500 max-w-sm">
              Hệ sinh thái Siêu ứng dụng Web3 thế hệ mới, tích hợp AI & GameFi giúp hàng tỷ người dùng tiếp cận Blockchain dễ dàng hơn bao giờ hết.
            </p>
          </div>
          <div className="text-left md:text-right">
             <p className="text-sm text-slate-600 uppercase font-bold tracking-widest mb-4">Official Channels</p>
             <div className="flex md:justify-end gap-4">
                <a 
                  href="https://t.me/metapasschat" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-cyan-500/20 text-white transition-all hover:text-cyan-400"
                  title="Telegram Community"
                >
                  <span className="sr-only">Telegram</span>
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.14-.26.26-.54.26l.213-3.05 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.87 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941z"/></svg>
                </a>
                <a 
                  href="https://x.com/Metapassglobal" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-cyan-500/20 text-white transition-all hover:text-cyan-400"
                  title="Follow on X (Twitter)"
                >
                  <span className="sr-only">X (Twitter)</span>
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </a>
                <a 
                  href="https://metapass.global/?via=dupiaz" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-cyan-500/20 text-white transition-all hover:text-cyan-400"
                  title="Official Website"
                >
                  <span className="sr-only">Website</span>
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zM11 7h2v10h-2V7z"/></svg>
                </a>
             </div>
          </div>
        </div>
        
        <div className="p-8 border-2 border-red-900/20 rounded-3xl bg-red-950/5 mb-12">
          <p className="text-xs text-slate-500 text-center uppercase tracking-widest mb-4 font-bold text-red-500/70">Cảnh báo rủi ro</p>
          <p className="text-xs text-slate-500 leading-relaxed text-center italic">
            Lưu ý: Thị trường tiền điện tử có biên độ dao động cao và rủi ro lớn. Tất cả thông tin trên trang web này mang tính chất cung cấp thông tin và giải trí, không phải là lời khuyên đầu tư hay tài chính chuyên nghiệp. Bạn nên tự nghiên cứu kỹ lưỡng (DYOR) và chỉ đầu tư với số vốn nhàn rỗi mà bạn sẵn sàng chấp nhận rủi ro mất mát. MetaPass không chịu trách nhiệm cho bất kỳ tổn thất tài chính nào phát sinh từ quyết định đầu tư của bạn.
          </p>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-slate-900 gap-4">
          <p className="text-slate-600 text-sm">© 2026 MetaPass Global Ecosystem. All Rights Reserved.</p>
          <div className="flex gap-8 text-sm text-slate-600">
            <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
