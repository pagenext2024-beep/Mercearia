
import React, { useState } from 'react';
import { generateRecipe } from '../services/gemini';
import { Recipe } from '../types';

const INGREDIENTS_OPTIONS = ['Tomate', 'Manjericão', 'Abobrinha', 'Quinoa', 'Pimentão', 'Alho', 'Limão Siciliano', 'Azeite Extra Virgem'];

const RecipeGenerator: React.FC = () => {
  const [selected, setSelected] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [recipe, setRecipe] = useState<Recipe | null>(null);

  const toggleIngredient = (ing: string) => {
    setSelected(prev => 
      prev.includes(ing) ? prev.filter(i => i !== ing) : [...prev, ing]
    );
  };

  const handleGenerate = async () => {
    if (selected.length === 0) return;
    setLoading(true);
    setRecipe(null);
    try {
      const data = await generateRecipe(selected);
      setRecipe(data);
    } catch (err) {
      alert('Houve um erro ao criar sua receita. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className="text-center mb-12">
        <span className="bg-[#A855F7] text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-4 inline-block shadow-lg">Gastronomia Digital</span>
        <h2 className="text-4xl md:text-6xl font-serif font-bold mb-4 text-[#1a2e1a]">Natus Chef <span className="text-[#A855F7]">IA</span></h2>
        <p className="text-[#5E635B] text-lg">Escolha o que você tem na cesta e nossa inteligência criará uma experiência exclusiva para você.</p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {INGREDIENTS_OPTIONS.map(ing => (
          <button
            key={ing}
            onClick={() => toggleIngredient(ing)}
            className={`px-6 py-3 rounded-2xl border-2 font-bold transition-all transform active:scale-95 ${
              selected.includes(ing) 
              ? 'bg-[#A855F7] text-white border-[#A855F7] shadow-lg' 
              : 'border-[#E8E2D9] text-[#5E635B] hover:border-[#A855F7] hover:text-[#A855F7]'
            }`}
          >
            {ing}
          </button>
        ))}
      </div>

      <div className="text-center mb-16">
        <button
          onClick={handleGenerate}
          disabled={loading || selected.length === 0}
          className="bg-[#1a2e1a] text-white px-12 py-5 rounded-full font-black text-xl hover:bg-[#A855F7] disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-2xl"
        >
          {loading ? 'Sintetizando Receita...' : 'Gerar Receita Personalizada'}
        </button>
      </div>

      {recipe && (
        <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-2xl border border-purple-100 animate-in fade-in slide-in-from-bottom-4 duration-700 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-50 rounded-full blur-3xl opacity-50 -mr-32 -mt-32"></div>
          
          <h3 className="text-4xl font-serif font-bold mb-6 text-[#1a2e1a] relative z-10">{recipe.title}</h3>
          <p className="text-[#5E635B] mb-12 italic text-lg relative z-10">"{recipe.description}"</p>
          
          <div className="grid md:grid-cols-2 gap-16 relative z-10">
            <div>
              <h4 className="font-black text-xs uppercase tracking-[0.3em] mb-6 text-[#A855F7] border-b border-purple-100 pb-2">Ingredientes</h4>
              <ul className="space-y-4 text-[#2D312B] font-medium">
                {recipe.ingredients.map((item, idx) => (
                  <li key={idx} className="flex items-center">
                    <span className="w-2 h-2 rounded-full bg-[#A855F7] mr-4 shadow-sm"></span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-black text-xs uppercase tracking-[0.3em] mb-6 text-[#22C55E] border-b border-green-100 pb-2">Modo de Preparo</h4>
              <ol className="space-y-6 text-[#2D312B] font-medium">
                {recipe.instructions.map((step, idx) => (
                  <li key={idx} className="flex">
                    <span className="font-serif font-black text-3xl text-gray-100 mr-6">{(idx + 1).toString().padStart(2, '0')}</span>
                    <p className="flex-1 pt-1 leading-relaxed">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecipeGenerator;
