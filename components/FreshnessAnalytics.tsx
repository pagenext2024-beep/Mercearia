
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const DATA = [
  { day: 'Seg', stock: 100, freshness: 95 },
  { day: 'Ter', stock: 85, freshness: 98 },
  { day: 'Qua', stock: 120, freshness: 92 },
  { day: 'Qui', stock: 95, freshness: 96 },
  { day: 'Sex', stock: 140, freshness: 99 },
  { day: 'Sab', stock: 110, freshness: 94 },
  { day: 'Dom', stock: 80, freshness: 90 },
];

const FreshnessAnalytics: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <div>
          <span className="text-[#22C55E] font-black text-xs tracking-[0.4em] uppercase mb-4 block">Bio-Informática Alimentar</span>
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 leading-tight text-[#1a2e1a]">Onde o dado encontra a <span className="text-[#22C55E]">Terra</span>.</h2>
          <p className="text-[#5E635B] text-xl mb-10 leading-relaxed">
            Eliminamos o desperdício através da precisão. Nossos sistemas rastreiam a vitalidade de cada lote, garantindo que você tenha acesso apenas ao que está no seu ápice nutricional.
          </p>
          <div className="grid grid-cols-2 gap-8">
            <div className="p-8 bg-[#F5F1E9] rounded-[2rem] shadow-sm border border-gray-100">
              <span className="text-5xl font-serif font-black text-[#22C55E]">97%</span>
              <p className="text-xs text-[#5E635B] mt-2 uppercase tracking-widest font-black">Score de Vitalidade</p>
            </div>
            <div className="p-8 bg-[#1a2e1a] rounded-[2rem] shadow-xl text-white">
              <span className="text-5xl font-serif font-black text-[#22C55E]">Zero</span>
              <p className="text-xs text-gray-400 mt-2 uppercase tracking-widest font-black">Intervenção Química</p>
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute -inset-4 bg-gradient-to-r from-[#22C55E] to-[#A855F7] rounded-[3rem] blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
          <div className="relative bg-[#1a2e1a] p-10 rounded-[2.5rem] shadow-2xl overflow-hidden min-h-[450px] border border-white/10">
            <h3 className="text-white font-serif text-2xl font-bold mb-8">Fluxo de Frescor em Tempo Real</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={DATA}>
                  <defs>
                    <linearGradient id="colorFresh" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22C55E" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#22C55E" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis dataKey="day" stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1a2e1a', border: '1px solid #22C55E', borderRadius: '16px', color: '#fff' }}
                    itemStyle={{ color: '#22C55E' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="freshness" 
                    stroke="#22C55E" 
                    strokeWidth={4}
                    fillOpacity={1} 
                    fill="url(#colorFresh)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-8 flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-gray-500">
              <span>● Rastreabilidade Ativa</span>
              <span className="text-[#22C55E]">Status: Operacional</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FreshnessAnalytics;
