
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 bg-[#FDFBF7]/90 backdrop-blur-md border-b border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <div className="flex items-center group cursor-pointer">
            <div className="w-10 h-10 bg-[#22C55E] rounded-xl mr-3 flex items-center justify-center transform group-hover:rotate-12 transition-all shadow-lg shadow-green-100">
              <span className="text-white font-serif font-black text-xl">N</span>
            </div>
            <span className="text-3xl font-serif font-black text-[#1a2e1a] tracking-tight">Natus</span>
          </div>
          <div className="hidden md:flex space-x-10 text-sm font-bold uppercase tracking-widest text-[#5E635B]">
            <a href="#produtos" className="hover:text-[#22C55E] transition-colors">Produtos</a>
            <a href="#ia-chef" className="hover:text-[#22C55E] transition-colors">Chef IA</a>
            <a href="#analiticos" className="hover:text-[#22C55E] transition-colors">Sustentabilidade</a>
            <a href="#" className="hover:text-[#22C55E] transition-colors">Filosofia</a>
          </div>
          <div className="flex items-center">
            <button className="bg-[#1a2e1a] text-white px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest hover:bg-[#22C55E] transition-all shadow-lg">
              Falar Conosco
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
