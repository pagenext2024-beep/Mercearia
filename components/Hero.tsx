
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-[#1a2e1a]">
      <img 
        src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=2000" 
        alt="Fresh organic produce" 
        className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105 transition-transform duration-[10000ms] hover:scale-100"
      />
      {/* Vivid gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1a2e1a] via-transparent to-transparent opacity-60"></div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <span className="inline-block text-white uppercase tracking-[0.3em] text-xs font-bold mb-6 bg-[#22C55E] px-6 py-2 rounded-full shadow-lg">
          O Futuro da Mercearia Local
        </span>
        <h1 className="text-5xl md:text-8xl text-white font-serif font-bold mb-8 leading-tight drop-shadow-xl">
          Sinta a essência do <span className="text-[#FACC15] italic">frescor</span> puro.
        </h1>
        <p className="text-xl md:text-2xl text-[#E8E2D9] mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
          A Natus combina a sabedoria da terra com a tecnologia para entregar alimentos que nutrem o corpo e a alma. Descubra uma nova forma de se conectar com a comida.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <a href="#produtos" className="w-full sm:w-auto bg-[#FACC15] text-[#1a2e1a] px-10 py-4 rounded-full text-lg font-black hover:scale-105 transition-all shadow-xl">
            Explorar Produtos
          </a>
          <a href="#ia-chef" className="w-full sm:w-auto border-2 border-white text-white backdrop-blur-sm px-10 py-4 rounded-full text-lg font-bold hover:bg-white/10 transition-all">
            Falar com Chef IA
          </a>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/60 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
