
import React from 'react';
import { SectionProps } from '../types';
import FadeInContainer from './FadeInContainer';

const Atelier: React.FC<SectionProps> = ({ id }) => {
  const details = [
    { src: 'https://images.unsplash.com/photo-1612459284970-e8f027596582?auto=format&fit=crop&q=80', label: 'Tissage Ancestral' },
    { src: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80', label: 'L\'Art de la Main' },
    { src: 'https://images.unsplash.com/photo-1558603668-6570496b66f8?auto=format&fit=crop&q=80', label: 'Détails d\'Or' },
    { src: 'https://images.unsplash.com/photo-1582533561751-ef6f6ab93a2e?auto=format&fit=crop&q=80', label: 'Finitions Royales' },
  ];

  return (
    <section id={id} className="py-24 md:py-40 bg-white px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <FadeInContainer>
            <span className="text-[10px] tracking-[0.4em] text-[#C5A059] uppercase block mb-4 font-semibold">Une Passion Contagieuse</span>
            <h2 className="text-3xl md:text-5xl font-light serif italic leading-tight">Transmettre le Geste Sacré</h2>
          </FadeInContainer>
          <FadeInContainer delay={200}>
            <p className="max-w-md text-black/50 font-light text-sm leading-relaxed text-justify">
              À travers les fils de l’enseignement, Ghislaine a semé les graines de la créativité. Elle a formé <strong>plus de 100 jeunes apprentis</strong>, tissant des liens solides et guidant leurs esprits vers des horizons infinis.
            </p>
          </FadeInContainer>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-32">
          {details.map((item, index) => {
            const localImages: Record<number, string> = {
              0: "/atelier-1.jpg",
              1: "/atelier-2.jpg",
              2: "/atelier-3.jpg",
              3: "/atelier-4.jpg"
            };
            const src = localImages[index] || item.src;

            return (
              <FadeInContainer key={index} delay={index * 150}>
                <div className="group relative overflow-hidden aspect-[3/4] bg-[#F9F8F6]">
                  <img 
                    src={src} 
                    alt={item.label} 
                    className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                    onError={(e) => {
                      if (localImages[index]) {
                        (e.target as HTMLImageElement).src = item.src;
                      }
                    }}
                  />
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-black/20 transition-all duration-500"></div>
                  <div className="absolute bottom-6 left-6 overflow-hidden">
                    <span className="block text-white text-[9px] tracking-[0.4em] uppercase translate-y-full group-hover:translate-y-0 transition-transform duration-500 font-medium">
                      {item.label}
                    </span>
                  </div>
                </div>
              </FadeInContainer>
            );
          })}
        </div>

        <div className="relative py-20 px-8 md:px-20 text-center border border-[#C5A059]/10 bg-[#F9F8F6]/50">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#F9F8F6] px-6">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C5A059" strokeWidth="1">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
          </div>
          <FadeInContainer>
            <p className="text-xl md:text-3xl font-light italic serif max-w-4xl mx-auto leading-relaxed text-black/90">
              "Ghislaine Amissah est la preuve vivante que la détermination et la créativité sont les fils conducteurs de la réussite."
            </p>
            <div className="mt-10 h-[1px] w-24 bg-[#C5A059]/30 mx-auto"></div>
          </FadeInContainer>
        </div>
      </div>
    </section>
  );
};

export default Atelier;
