
import React, { useState } from 'react';
import { SectionProps } from '../types';
import FadeInContainer from './FadeInContainer';

const Contact: React.FC<SectionProps> = ({ id }) => {
  const [formState, setFormState] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('sending');
    // Simulation d'envoi
    setTimeout(() => {
      setFormState('success');
      setTimeout(() => setFormState('idle'), 5000);
    }, 1500);
  };

  return (
    <section id={id} className="py-24 md:py-40 bg-[#F9F8F6] px-6 md:px-12">
      <div className="max-w-5xl mx-auto border-[1px] border-black/10 p-8 md:p-24 bg-white shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32">
          
          <FadeInContainer>
            <h2 className="text-3xl md:text-4xl font-light mb-12 italic serif">Privilège du Sur-Mesure</h2>
            <div className="space-y-10 text-black/80 font-light">
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#C5A059] mb-2">L'Atelier</p>
                <p className="text-lg font-light">Et G crea Lomé<br />Rue Goani<br />Lomé, Togo</p>
                <a 
                  href="https://maps.app.goo.gl/6PZKcSFPrC73juwb6" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[10px] tracking-[0.1em] uppercase text-[#C5A059] hover:underline mt-2 inline-block"
                >
                  Voir sur Google Maps
                </a>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#C5A059] mb-2">Ligne Directe</p>
                <p className="text-lg font-light">
                  <a href="tel:+22892505700" className="hover:text-[#C5A059] transition-colors">+228 92 50 57 00</a>
                </p>
                <p className="text-lg font-light">
                  <a href="mailto:contact@etgcrea-lome.com" className="hover:text-[#C5A059] transition-colors">contact@etgcrea-lome.com</a>
                </p>
              </div>
              <div>
                <p className="text-sm italic opacity-60">Consultations privées sur rendez-vous uniquement.</p>
              </div>
            </div>
          </FadeInContainer>

          <FadeInContainer delay={300}>
            {formState === 'success' ? (
              <div className="h-full flex flex-col justify-center items-center text-center animate-[fadeIn_0.5s_ease-out]">
                <div className="w-12 h-12 rounded-full border border-[#C5A059] flex items-center justify-center mb-6">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C5A059" strokeWidth="1.5">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <h3 className="text-xl font-light mb-2">Demande Reçue</h3>
                <p className="text-sm text-black/60 font-light">Notre concierge vous contactera dans les plus brefs délais pour confirmer votre rendez-vous.</p>
              </div>
            ) : (
              <form className="space-y-8" onSubmit={handleSubmit}>
                <div className="relative border-b border-black/10 focus-within:border-black transition-colors py-2">
                  <input 
                    required
                    type="text" 
                    placeholder="VOTRE NOM" 
                    className="w-full bg-transparent outline-none text-[10px] tracking-[0.2em] font-light placeholder:text-black/20"
                  />
                </div>
                <div className="relative border-b border-black/10 focus-within:border-black transition-colors py-2">
                  <input 
                    required
                    type="email" 
                    placeholder="VOTRE EMAIL" 
                    className="w-full bg-transparent outline-none text-[10px] tracking-[0.2em] font-light placeholder:text-black/20"
                  />
                </div>
                <div className="relative border-b border-black/10 focus-within:border-black transition-colors py-2">
                  <textarea 
                    required
                    rows={4} 
                    placeholder="VOTRE PROJET COUTURE" 
                    className="w-full bg-transparent outline-none text-[10px] tracking-[0.2em] font-light placeholder:text-black/20 resize-none"
                  />
                </div>
                <button 
                  type="submit" 
                  disabled={formState === 'sending'}
                  className="w-full py-4 bg-black text-white text-[10px] tracking-[0.4em] uppercase hover:bg-black/90 transition-all disabled:opacity-50"
                >
                  {formState === 'sending' ? 'TRANSMISSION...' : 'SOLLICITER UN RENDEZ-VOUS'}
                </button>
              </form>
            )}
          </FadeInContainer>

        </div>
      </div>
    </section>
  );
};

export default Contact;
