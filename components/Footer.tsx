
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2D312B] text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <span className="text-4xl font-serif font-bold text-white mb-6 block">Natus</span>
            <p className="text-[#A3A8A0] leading-relaxed">
              Resgatando a conexão entre as mãos que plantam e as mesas que alimentam.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-6">Menu</h4>
            <ul className="space-y-4 text-[#A3A8A0]">
              <li><a href="#" className="hover:text-white transition-colors">Produtos</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Nossa IA</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sustentabilidade</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Localização</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-6">Legal</h4>
            <ul className="space-y-4 text-[#A3A8A0]">
              <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacidade</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookies</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-6">Newsletter</h4>
            <p className="text-[#A3A8A0] text-sm mb-4 text-sm">Receba dicas de culinária e novidades da colheita.</p>
            <div className="flex bg-white/10 rounded-full p-1 border border-white/20">
              <input 
                type="email" 
                placeholder="seu@email.com" 
                className="bg-transparent border-none focus:ring-0 text-sm px-4 flex-1 outline-none"
              />
              <button className="bg-white text-[#2D312B] px-6 py-2 rounded-full text-xs font-bold hover:bg-[#4A6741] hover:text-white transition-all">
                Assinar
              </button>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[#5E635B] text-sm">
            © {new Date().getFullYear()} Natus Mercearia Inteligente. Todos os direitos reservados.
          </p>
          <div className="flex space-x-6">
            {['Instagram', 'LinkedIn', 'X'].map(social => (
              <a key={social} href="#" className="text-[#5E635B] hover:text-white transition-colors text-sm uppercase tracking-widest font-bold">
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
