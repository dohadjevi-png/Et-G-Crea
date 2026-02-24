
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { SectionProps } from '../types';
import FadeInContainer from './FadeInContainer';

const Univers: React.FC<SectionProps> = ({ id }) => {
  const navigate = useNavigate();

  const handleExplore = () => {
    navigate('/gallery');
  };

  return (
    <section id={id} className="py-24 bg-black text-white px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <FadeInContainer>
            <span className="text-[10px] tracking-[0.4em] text-[#C5A059] uppercase block mb-4">Nos Expressions</span>
            <h2 className="text-3xl md:text-5xl font-light italic serif">Les Univers</h2>
          </FadeInContainer>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-start">
          {/* Univers Femme */}
          <FadeInContainer>
            <div className="group cursor-pointer">
              <div className="relative aspect-[4/6] md:aspect-[3/4] overflow-hidden mb-8">
                <img 
                  src="/univers-femme.jpg" 
                  alt="Haute Couture Africaine Femme - La Reine Moderne" 
                  className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1589156229687-496a31ad1d1f?auto=format&fit=crop&q=85&w=1200";
                  }}
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-700"></div>
                <div className="absolute inset-0 border-[0.5px] border-white/10 m-6 pointer-events-none"></div>
              </div>
              <h3 className="text-2xl font-light mb-4 tracking-wide">La Reine Moderne</h3>
              <p className="text-white/60 font-light text-sm tracking-wide leading-relaxed mb-8 max-w-sm">
                Des silhouettes majestueuses où le pagne tissé rencontre la soie. Une ode à la femme africaine souveraine, parée de détails brodés à la main dans notre atelier de Lomé.
              </p>
              <button 
                onClick={() => handleExplore()}
                className="group/btn relative overflow-hidden text-[10px] tracking-[0.3em] uppercase border border-white/20 px-10 py-4 transition-all hover:border-white"
              >
                <span className="relative z-10 transition-colors duration-500 group-hover/btn:text-black">Explorer la Collection</span>
                <div className="absolute inset-0 bg-white translate-y-full transition-transform duration-500 group-hover/btn:translate-y-0"></div>
              </button>
            </div>
          </FadeInContainer>

          {/* Univers Prestige */}
          <FadeInContainer delay={300}>
            <div className="group cursor-pointer md:mt-32">
              <div className="relative aspect-[4/6] md:aspect-[3/4] overflow-hidden mb-8">
                <img 
                  src="/univers-prestige.jpg" 
                  alt="Haute Couture Africaine - L'Éclat du Soir" 
                  className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1560773021-6330058bfa0b?auto=format&fit=crop&q=85&w=1200";
                  }}
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-700"></div>
                <div className="absolute inset-0 border-[0.5px] border-white/10 m-6 pointer-events-none"></div>
              </div>
              <h3 className="text-2xl font-light mb-4 tracking-wide">L'Éclat du Soir</h3>
              <p className="text-white/60 font-light text-sm tracking-wide leading-relaxed mb-8 max-w-sm">
                L'excellence des grands soirs. Des créations de gala où le prestige rencontre l'audace, conçues pour illuminer vos moments les plus mémorables.
              </p>
              <button 
                onClick={() => handleExplore()}
                className="group/btn relative overflow-hidden text-[10px] tracking-[0.3em] uppercase border border-white/20 px-10 py-4 transition-all hover:border-white"
              >
                <span className="relative z-10 transition-colors duration-500 group-hover/btn:text-black">Découvrir l'Univers</span>
                <div className="absolute inset-0 bg-white translate-y-full transition-transform duration-500 group-hover/btn:translate-y-0"></div>
              </button>
            </div>
          </FadeInContainer>
        </div>
      </div>
    </section>
  );
};

export default Univers;
