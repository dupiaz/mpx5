
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-md py-3 border-b border-cyan-500/20' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        <a href="https://metapass.global/?via=dupiaz" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center font-bold text-white text-xl transition-transform group-hover:scale-110">M</div>
          <span className="text-2xl font-bold tracking-tighter font-montserrat hidden sm:block">METAPASS</span>
        </a>
        <div className="flex items-center gap-6">
          <a href="#roadmap" className="text-sm font-medium hover:text-cyan-400 transition-colors hidden md:block uppercase tracking-wider">Lộ trình</a>
          <a href="#faq" className="text-sm font-medium hover:text-cyan-400 transition-colors hidden md:block uppercase tracking-wider">Hỏi đáp</a>
          <a 
            href="https://www.lbank.com/trade/mpx_usdt?via=dupiaz" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-orange-600 hover:bg-orange-500 text-white px-6 py-2 rounded-full font-bold text-sm transition-all glow-orange inline-block"
          >
            SỞ HỮU MPX
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
