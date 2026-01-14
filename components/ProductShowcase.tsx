
import React from 'react';
import { Product } from '../types';

const PRODUCTS: Product[] = [
  { 
    id: '1', 
    name: 'Tomate Heirloom Rubi', 
    category: 'Legumes', 
    unit: 'kg', 
    freshness: 98, 
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=400',
    description: 'Variedade ancestral cultivada com fertilização orgânica mínima para preservar o sabor real.',
    origin: 'Fazenda Terra Viva, Vale do Sol'
  },
  { 
    id: '2', 
    name: 'Manjericão Roxo Imperial', 
    category: 'Ervas', 
    unit: 'un', 
    freshness: 100, 
    image: 'https://i.ibb.co/dsykpDdr/composicao-de-ingredientes-helathy-moderna.jpg',
    description: 'Folhas aromáticas intensas, colhidas ao amanhecer para manter os óleos essenciais intactos.',
    origin: 'Horta Hidropônica Natus'
  },
  { 
    id: '3', 
    name: 'Pêssego Bio Aurora', 
    category: 'Frutas', 
    unit: 'kg', 
    freshness: 92, 
    image: 'https://i.ibb.co/S4hkfdmy/uvas-morangos-abacaxi-kiwi-damasco-banana-e-abacaxi-inteiro.jpg',
    description: 'Frutas selecionadas por sensores de doçura, garantindo a maturação perfeita em cada lote.',
    origin: 'Pomar da Serra Gaúcha'
  },
  { 
    id: '4', 
    name: 'Pão de Fermentação Natural', 
    category: 'Padaria', 
    unit: 'un', 
    freshness: 95, 
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400',
    description: 'Massa madre de 50 anos, fermentação lenta de 48h para melhor digestibilidade e crosta perfeita.',
    origin: 'Padaria Artesanal Natus'
  },
];

const ProductShowcase: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-[#1a2e1a] mb-4">
            Nossas <span className="text-[#22C55E]">Riquezas</span>
          </h2>
          <p className="text-[#5E635B] max-w-xl text-lg">
            Muito mais que alimentos, entregamos histórias e vitalidade. Conheça a origem e a ciência por trás de cada colheita.
          </p>
        </div>
        <div className="flex space-x-2">
          {['Tudo', 'Frutas', 'Legumes', 'Padaria'].map((cat) => (
            <button key={cat} className="px-6 py-2 text-sm font-bold rounded-full border border-[#E8E2D9] hover:bg-[#22C55E] hover:text-white hover:border-[#22C55E] transition-all">
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {PRODUCTS.map((product) => (
          <div key={product.id} className="group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all border border-gray-100 flex flex-col h-full">
            <div className="relative overflow-hidden aspect-[4/5] bg-[#F5F1E9]">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute top-4 left-4 bg-[#22C55E] text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                {product.category}
              </div>
              <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold text-[#1a2e1a] flex items-center space-x-1 shadow-md">
                <div className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse"></div>
                <span>{product.freshness}% Frescor</span>
              </div>
            </div>
            
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-2xl font-serif font-bold mb-2 group-hover:text-[#22C55E] transition-colors">{product.name}</h3>
              <p className="text-[#5E635B] text-sm mb-4 line-clamp-2 italic">"{product.description}"</p>
              
              <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-black text-gray-400 tracking-widest">Origem</span>
                  <span className="text-xs font-bold text-[#22C55E]">{product.origin}</span>
                </div>
                <button className="text-[10px] font-black uppercase tracking-widest text-[#1a2e1a] hover:text-[#22C55E] flex items-center group/btn transition-colors">
                  Saiba Mais
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 ml-1 transform group-hover/btn:translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductShowcase;
