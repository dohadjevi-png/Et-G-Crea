
import React from 'react';
import { SectionProps } from '../types';
import FadeInContainer from './FadeInContainer';

const Heritage: React.FC<SectionProps> = ({ id }) => {
  return (
    <section id={id} className="py-24 md:py-44 bg-[#F9F8F6] px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Portrait & Biographie */}
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-32 mb-40">
          <div className="w-full lg:w-5/12 order-2 lg:order-1">
            <FadeInContainer>
              <div className="relative group">
                {/* Cadre de luxe autour de la photo */}
                <div className="relative aspect-[3/4] overflow-hidden bg-white p-3 shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
                  <div className="absolute inset-0 border-[1px] border-black/5 z-10 pointer-events-none m-6"></div>
                  <img 
                    src="/ghislaine.jpg" 
                    alt="Ghislaine Amissah - Fondatrice de Et G Créa" 
                    className="w-full h-full object-cover transition-transform duration-[5s] group-hover:scale-105"
                    onError={(e) => {
                      // Fallback to placeholder if local image is not yet uploaded
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1531123897727-8f129e16fd3c?auto=format&fit=crop&q=90&w=1200";
                    }}
                  />
                </div>
                {/* Décoration or subtile */}
                <div className="absolute -top-6 -right-6 w-32 h-32 border-t border-right border-[#C5A059]/30 -z-10"></div>
                <div className="absolute -bottom-6 -left-6 w-32 h-32 border-b border-left border-[#C5A059]/30 -z-10"></div>
                
                <p className="mt-8 text-[10px] tracking-[0.4em] uppercase text-[#C5A059] font-medium text-center lg:text-left">
                  Ghislaine Amissah — Fondatrice
                </p>
              </div>
            </FadeInContainer>
          </div>

          <div className="w-full lg:w-7/12 order-1 lg:order-2">
            <FadeInContainer delay={200}>
              <span className="text-[10px] tracking-[0.5em] text-[#C5A059] uppercase block mb-8 font-semibold">L'Héritage d'une Passion</span>
              <h2 className="text-4xl md:text-6xl font-light mb-12 leading-tight italic serif">
                Entre les épingles <br />& les croquis…
              </h2>
              <div className="space-y-8 text-black/80 font-light leading-relaxed text-lg text-justify">
                <p>
                  Dans les méandres de ses études entre le <strong>Togo et la Guinée</strong>, Ghislaine s’est éveillée à la beauté des étoffes, tricotant son rêve dans les mailles de la mode. Malgré un départ dans le monde du secrétariat, son cœur battait au rythme des croquis et des épingles.
                </p>
                <p>
                  Après avoir tissé ses connaissances au prestigieux <strong>Institut de Couture et de Coupe Professionnelle (ICCP)</strong> au Togo, elle se laisse porter par la brise parfumée de l’Italie. Là-bas, les maîtres de la couture <strong>Akou et Abalo Simon</strong> l'ont accueillie dans leur atelier, où son talent a fleuri entre les étoffes luxuriantes.
                </p>
                <div className="pl-10 border-l-[1px] border-[#C5A059] py-4 my-12 bg-white/50 backdrop-blur-sm">
                  <p className="italic serif text-2xl text-black/90 leading-relaxed">
                    "En 1994, elle ouvre « Création Ghis ». Un défi de maman et femme dévouée qui, grâce au soutien de sa famille, devient une source d'inspiration pure."
                  </p>
                </div>
              </div>
            </FadeInContainer>
          </div>
        </div>

        {/* Section Symbolique Divine & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-stretch">
          <FadeInContainer className="h-full">
            <div className="bg-white p-12 md:p-20 h-full border border-black/5 flex flex-col justify-center shadow-sm">
              <span className="text-[9px] tracking-[0.4em] text-[#C5A059] uppercase block mb-6">La Signification</span>
              <h3 className="text-2xl md:text-3xl font-light italic serif mb-8">
                « Et G Créa… » : <br /><span className="text-[#C5A059]">La Grâce Divine</span>
              </h3>
              <p className="text-black/60 font-light leading-loose text-base text-justify">
                En 2007, l'atelier devient <strong>« Et G Créa… »</strong>, en corrélation avec <strong>« Et Dieu Créa… »</strong>. Ce nom évoque le commencement sacré, l’acte de naissance d’un univers infini. Ce souffle insuffle une énergie transcendante dans chaque pièce conçue, rappelant la puissance qui réside dans la détermination et la créativité.
              </p>
            </div>
          </FadeInContainer>

          <FadeInContainer delay={300} className="h-full">
            <div className="bg-black text-white p-12 md:p-20 h-full flex flex-col justify-center relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#C5A059]/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:bg-[#C5A059]/10 transition-colors duration-1000"></div>
              <span className="text-[9px] tracking-[0.4em] text-[#C5A059] uppercase block mb-6">Demain</span>
              <h3 className="text-2xl md:text-3xl font-light italic serif mb-8">
                Brodons l’Avenir
              </h3>
              <p className="text-white/60 font-light leading-loose text-base mb-10 text-justify">
                Aujourd’hui, alors que le soleil se couche sur trois décennies de création, Ghislaine monte le regard au-dessus des nuages. Son objectif : l’ouverture d’un <strong>Showroom d'exception</strong> et d’un <strong>Centre de Formation</strong> pour transmettre ce savoir-faire unique aux futures générations.
              </p>
              <div className="flex items-center gap-6">
                <div className="h-[1px] w-12 bg-[#C5A059]"></div>
                <span className="text-[10px] tracking-[0.4em] uppercase text-[#C5A059] font-medium">Déterminée à réussir</span>
              </div>
            </div>
          </FadeInContainer>
        </div>
      </div>
    </section>
  );
};

export default Heritage;
