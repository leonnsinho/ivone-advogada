import React, { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
    setIsMobileMenuOpen(false); // Fecha o menu mobile após clicar
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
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
              alt="Ivone Teixeira Velasque Advogada" 
              className="h-10 w-10 object-contain"
            />
            <div>
              <h1 className={`text-xl font-bold transition-colors duration-300 ${
                isScrolled ? 'text-[#8D0301]' : 'text-white'
              }`}>
                Ivone Teixeira Velasque
              </h1>
              <p className={`text-sm transition-colors duration-300 ${
                isScrolled ? 'text-gray-600' : 'text-white/80'
              }`}>
                OAB/RS 29.498
              </p>
            </div>
          </div>

          {/* Menu Desktop */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('inicio')}
              className={`transition-colors duration-300 hover:text-[#AD0F0C] ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              Início
            </button>
            <button 
              onClick={() => scrollToSection('areas')}
              className={`transition-colors duration-300 hover:text-[#AD0F0C] ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              Trabalhista
            </button>
            <button 
              onClick={() => scrollToSection('diferenciais')}
              className={`transition-colors duration-300 hover:text-[#AD0F0C] ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              Por Que Escolher
            </button>
            <button 
              onClick={() => scrollToSection('depoimentos')}
              className={`transition-colors duration-300 hover:text-[#AD0F0C] ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              Avaliações
            </button>
            <button 
              onClick={() => scrollToSection('localizacao')}
              className={`transition-colors duration-300 hover:text-[#AD0F0C] ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              Escritórios
            </button>
            <button 
              onClick={() => scrollToSection('sobre')}
              className={`transition-colors duration-300 hover:text-[#AD0F0C] ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              Sobre
            </button>
            <button 
              onClick={() => scrollToSection('contato')}
              className={`transition-colors duration-300 hover:text-[#AD0F0C] ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              Contato
            </button>
          </div>

          {/* Botão WhatsApp Desktop */}
          <div className="hidden md:flex">
            <a 
              href="https://wa.link/1rbn3r" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#8D0301] hover:bg-[#AD0F0C] text-white px-6 py-3 transition-all duration-300 flex items-center space-x-2"
            >
              <Phone className="h-4 w-4" />
              <span>Fale com um Especialista</span>
            </a>
          </div>

          {/* Botão Hamburger Mobile */}
          <button
            onClick={toggleMobileMenu}
            className={`md:hidden p-2 transition-colors duration-300 ${
              isScrolled ? 'text-[#8D0301]' : 'text-white'
            }`}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Overlay escuro para mobile */}
        {isMobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity duration-300"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        {/* Sidebar Mobile */}
        <div className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 md:hidden transform transition-all duration-300 ease-in-out overflow-y-auto ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          {/* Header do Sidebar */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <img 
                src="/isotipo.png" 
                alt="Ivone Teixeira Velasque Advogada" 
                className="h-8 w-8 object-contain"
              />
              <div>
                <h2 className="text-lg font-bold text-[#8D0301]">
                  Ivone Teixeira Velasque
                </h2>
                <p className="text-sm text-gray-600">
                  OAB/RS 29.498
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 text-gray-500 hover:text-[#8D0301] transition-colors duration-300"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Menu Items */}
          <div className="flex flex-col p-4 space-y-4 pb-32">
            <button 
              onClick={() => scrollToSection('inicio')}
              className="flex items-center space-x-3 text-left text-gray-700 hover:text-[#8D0301] transition-colors duration-300 group py-2"
            >
              <div className="w-1 h-6 bg-transparent group-hover:bg-[#8D0301] transition-colors duration-300"></div>
              <span className="text-base font-medium">Início</span>
            </button>
            
            <button 
              onClick={() => scrollToSection('areas')}
              className="flex items-center space-x-3 text-left text-gray-700 hover:text-[#8D0301] transition-colors duration-300 group py-2"
            >
              <div className="w-1 h-6 bg-transparent group-hover:bg-[#8D0301] transition-colors duration-300"></div>
              <span className="text-base font-medium">Trabalhista</span>
            </button>
            
            <button 
              onClick={() => scrollToSection('diferenciais')}
              className="flex items-center space-x-3 text-left text-gray-700 hover:text-[#8D0301] transition-colors duration-300 group py-2"
            >
              <div className="w-1 h-6 bg-transparent group-hover:bg-[#8D0301] transition-colors duration-300"></div>
              <span className="text-base font-medium">Por Que Escolher</span>
            </button>
            
            <button 
              onClick={() => scrollToSection('depoimentos')}
              className="flex items-center space-x-3 text-left text-gray-700 hover:text-[#8D0301] transition-colors duration-300 group py-2"
            >
              <div className="w-1 h-6 bg-transparent group-hover:bg-[#8D0301] transition-colors duration-300"></div>
              <span className="text-base font-medium">Avaliações</span>
            </button>
            
            <button 
              onClick={() => scrollToSection('localizacao')}
              className="flex items-center space-x-3 text-left text-gray-700 hover:text-[#8D0301] transition-colors duration-300 group py-2"
            >
              <div className="w-1 h-6 bg-transparent group-hover:bg-[#8D0301] transition-colors duration-300"></div>
              <span className="text-base font-medium">Escritórios</span>
            </button>
            
            <button 
              onClick={() => scrollToSection('sobre')}
              className="flex items-center space-x-3 text-left text-gray-700 hover:text-[#8D0301] transition-colors duration-300 group py-2"
            >
              <div className="w-1 h-6 bg-transparent group-hover:bg-[#8D0301] transition-colors duration-300"></div>
              <span className="text-base font-medium">Sobre</span>
            </button>
            
            <button 
              onClick={() => scrollToSection('contato')}
              className="flex items-center space-x-3 text-left text-gray-700 hover:text-[#8D0301] transition-colors duration-300 group py-2"
            >
              <div className="w-1 h-6 bg-transparent group-hover:bg-[#8D0301] transition-colors duration-300"></div>
              <span className="text-base font-medium">Contato</span>
            </button>

            <hr className="border-gray-200" />

            {/* Botão WhatsApp no Sidebar */}
            <a 
              href="https://wa.link/1rbn3r" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-[#8D0301] to-[#AD0F0C] hover:from-[#AD0F0C] hover:to-[#8D0301] text-white px-4 py-3 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Phone className="h-4 w-4" />
              <span className="font-medium text-sm">Fale com um Especialista</span>
            </a>

            {/* Informações de Contato */}
            <div className="pt-3 border-t border-gray-200">
              <p className="text-xs text-gray-600 mb-1">Horário de Atendimento:</p>
              <p className="text-xs font-medium text-gray-800">Segunda a Sexta</p>
              <p className="text-xs text-gray-600">08:30 às 12:00 • 13:30 às 18:00</p>
            </div>
          </div>

          {/* Footer do Sidebar */}
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-gray-50">
            <p className="text-xs text-gray-500 text-center">
              Velasque & Osório Advogados Associados
            </p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;