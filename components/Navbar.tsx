
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

interface NavbarProps {
  scrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: 'LA CRÉATRICE', href: '#heritage' },
    { label: 'UNIVERS', href: '#univers' },
    { label: 'L\'ATELIER', href: '#atelier' },
    { label: 'RENDEZ-VOUS', href: '#contact' },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    
    if (location.pathname !== '/') {
      navigate('/');
      // Wait for navigation to complete before scrolling
      setTimeout(() => {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const isGallery = location.pathname === '/gallery';

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ease-in-out px-6 md:px-12 h-16 flex items-center justify-between
      ${(scrolled || isGallery) ? 'bg-[#F9F8F6]/95 backdrop-blur-sm border-b border-black/5' : 'bg-transparent'}`}
    >
      <div className="flex-1">
        <a 
          href="#hero" 
          onClick={(e) => scrollToSection(e, '#hero')}
          className={`text-sm tracking-[0.3em] font-light hover:text-[#C5A059] transition-colors ${isGallery ? 'text-black' : ''}`}
        >
          ET G CREA
        </a>
      </div>

      <div className="hidden md:flex gap-12 flex-none">
        {navItems.map((item) => (
          <a 
            key={item.label}
            href={item.href}
            onClick={(e) => scrollToSection(e, item.href)}
            className={`text-[10px] tracking-[0.2em] font-medium transition-all duration-300 hover:text-[#C5A059] hover:opacity-100 opacity-70 ${isGallery ? 'text-black' : ''}`}
          >
            {item.label}
          </a>
        ))}
      </div>

      <div className="flex-1 flex justify-end">
        <button 
          className={`md:hidden ${isGallery ? 'text-black' : ''}`}
          onClick={() => {
            if (location.pathname !== '/') {
              navigate('/');
              setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 100);
            } else {
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
