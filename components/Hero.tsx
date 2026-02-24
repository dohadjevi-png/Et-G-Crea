
import React from 'react';
import { SectionProps } from '../types';

const Hero: React.FC<SectionProps> = ({ id }) => {
  const scrollToHeritage = () => {
    const element = document.getElementById('heritage');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id={id} className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-[20s] hover:scale-110"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1523461777210-94d3fd4eb2ee?auto=format&fit=crop&q=90&w=1920")',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-black/50 backdrop-brightness-90"></div>
      </div>

      <div className="relative z-10 text-center px-4">
        <h1 className="text-white text-4xl md:text-6xl lg:text-8xl font-light tracking-wider animate-[fadeIn_2s_ease-out]">
          Et G crea
        </h1>
        <div className="w-16 h-[1px] bg-[#C5A059] mx-auto my-10 animate-[grow_1.5s_ease-out]"></div>
        <p className="text-white/90 text-sm md:text-lg tracking-[0.5em] uppercase font-light animate-[fadeIn_2.5s_ease-out] mb-12">
          L'Élégance Togolaise Réinventée
        </p>
        <button 
          onClick={scrollToHeritage}
          className="group relative overflow-hidden animate-[fadeIn_3s_ease-out] text-white text-[10px] tracking-[0.4em] uppercase border border-white/30 px-12 py-5 transition-all duration-500"
        >
          <span className="relative z-10 group-hover:text-black transition-colors duration-500">Explorer la Maison</span>
          <div className="absolute inset-0 bg-white translate-y-full transition-transform duration-500 group-hover:translate-y-0"></div>
        </button>
      </div>

      <div 
        className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer group" 
        onClick={scrollToHeritage}
      >
        <div className="w-[1px] h-12 bg-white/30 relative">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-[#C5A059] group-hover:h-full transition-all"></div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes grow {
          from { width: 0; }
          to { width: 64px; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
