
import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

const Gallery: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const images = [
    { src: '/univers-femme.jpg', title: 'La Reine Moderne', category: 'Univers' },
    { src: '/univers-prestige.jpg', title: "L'Éclat du Soir", category: 'Univers' },
    { src: '/catalogue-1.jpg', title: 'Silhouette Impériale', category: 'Collection' },
    { src: '/catalogue-2.jpg', title: 'Élégance Sahélienne', category: 'Collection' },
    { src: '/catalogue-3.jpg', title: 'Majesté de Lomé', category: 'Collection' },
    { src: '/catalogue-4.jpg', title: 'Reflet de Tradition', category: 'Collection' },
    { src: '/catalogue-5.jpg', title: 'Audace Contemporaine', category: 'Collection' },
    { src: '/catalogue-6.jpg', title: 'Souveraine d\'Afrique', category: 'Collection' },
    { src: '/atelier-1.jpg', title: 'Tissage Ancestral', category: 'Atelier' },
    { src: '/atelier-2.jpg', title: "L'Art de la Main", category: 'Atelier' },
    { src: '/atelier-3.jpg', title: "Détails d'Or", category: 'Atelier' },
    { src: '/atelier-4.jpg', title: 'Finitions Royales', category: 'Atelier' },
    { src: '/ghislaine.jpg', title: 'La Créatrice', category: 'Héritage' },
  ];

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-black pt-32 pb-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <button 
              onClick={() => navigate('/')}
              className="text-[10px] tracking-[0.3em] uppercase opacity-40 hover:opacity-100 transition-opacity mb-8 flex items-center gap-2"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              Retour
            </button>
            <span className="text-[10px] tracking-[0.4em] text-[#C5A059] uppercase block mb-4">Catalogue Digital</span>
            <h1 className="text-4xl md:text-6xl font-light italic serif">L'Univers Et G Créa</h1>
          </div>
          <p className="max-w-md text-black/50 font-light text-sm leading-relaxed text-justify">
            Explorez notre collection exclusive. Chaque pièce est une œuvre d'art unique, façonnée avec passion dans notre atelier de Lomé.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((image, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden mb-4 bg-black/5">
                <img 
                  src={image.src} 
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${index}/800/1200`;
                  }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500"></div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-light tracking-wide">{image.title}</h3>
                  <span className="text-[9px] tracking-[0.2em] uppercase opacity-40">{image.category}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
