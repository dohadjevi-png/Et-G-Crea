import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-20 bg-[#F9F8F6] border-t border-black/5 px-6 md:px-12 text-black">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Logo / Brand Name */}
        <div className="mb-12 text-center">
          <span className="text-xl tracking-[0.5em] font-light block mb-2">ET G CREA</span>
          <span className="text-[9px] tracking-[0.3em] uppercase opacity-40">Haute Couture Africaine — Lomé</span>
        </div>

        {/* Social Links */}
        <div className="flex gap-10 mb-16">
          <a 
            href="https://www.instagram.com/et_g_crea_couture?igsh=aGpuOHAzaXJ3NGZj" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-[10px] tracking-[0.2em] opacity-60 hover:opacity-100 hover:text-[#C5A059] transition-all"
          >
            INSTAGRAM
          </a>
          <a href="#" className="text-[10px] tracking-[0.2em] opacity-60 hover:opacity-100 hover:text-[#C5A059] transition-all">PINTEREST</a>
          <a href="#" className="text-[10px] tracking-[0.2em] opacity-60 hover:opacity-100 hover:text-[#C5A059] transition-all">LINKEDIN</a>
        </div>

        {/* Horizontal Divider */}
        <div className="w-16 h-[1px] bg-black/10 mb-16"></div>

        {/* Copyright & Legal */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[9px] tracking-[0.1em] opacity-30 uppercase font-light">
            &copy; {currentYear} ET G CREA — L'EXCELLENCE TOGOLAISE. TOUS DROITS RÉSERVÉS.
          </p>
          
          <div className="flex gap-8">
            <a href="#" className="text-[9px] tracking-[0.1em] opacity-30 hover:opacity-60 transition-opacity uppercase font-light">Mentions Légales</a>
            <a href="#" className="text-[9px] tracking-[0.1em] opacity-30 hover:opacity-60 transition-opacity uppercase font-light">Politique de Confidentialité</a>
            <a href="#" className="text-[9px] tracking-[0.1em] opacity-30 hover:opacity-60 transition-opacity uppercase font-light">Accessibilité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;