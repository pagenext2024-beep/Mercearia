
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductShowcase from './components/ProductShowcase';
import RecipeGenerator from './components/RecipeGenerator';
import FreshnessAnalytics from './components/FreshnessAnalytics';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <section id="produtos" className="py-20 bg-white">
          <ProductShowcase />
        </section>
        <section id="ia-chef" className="py-20 bg-[#F5F1E9]">
          <RecipeGenerator />
        </section>
        <section id="analiticos" className="py-20 bg-white overflow-hidden">
          <FreshnessAnalytics />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
