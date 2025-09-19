import React, { useState, useEffect } from 'react';
import { Phone } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white shadow-lg py-4' 
        : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img 
              src="/isotipo.png" 
              alt="Ivone Teixeira Advogada" 
              className="h-10 w-10 object-contain"
            />
            <div>
              <h1 className={`text-xl font-bold transition-colors duration-300 ${
                isScrolled ? 'text-[#8D0301]' : 'text-white'
              }`}>
                Ivone Teixeira
              </h1>
              <p className={`text-sm transition-colors duration-300 ${
                isScrolled ? 'text-gray-600' : 'text-white/80'
              }`}>
                OAB/RS 29.498
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('sobre')}
              className={`transition-colors duration-300 hover:text-[#AD0F0C] ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              Sobre
            </button>
            <button 
              onClick={() => scrollToSection('areas')}
              className={`transition-colors duration-300 hover:text-[#AD0F0C] ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              Áreas de Atuação
            </button>
            <button 
              onClick={() => scrollToSection('localizacao')}
              className={`transition-colors duration-300 hover:text-[#AD0F0C] ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              Escritórios
            </button>
          </div>

          <a 
            href="https://wa.link/1rbn3r" 
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#8D0301] hover:bg-[#AD0F0C] text-white px-6 py-3 transition-all duration-300 flex items-center space-x-2"
          >
            <Phone className="h-4 w-4" />
            <span>Consulta WhatsApp</span>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;