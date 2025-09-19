import React, { useState } from 'react';
import { MessageCircle, Instagram, X } from 'lucide-react';

const FloatingButtons = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  // Debug log
  console.log('FloatingButtons renderizado');

  return (
    <>
      <style>{`
        .floating-button-container {
          position: fixed !important;
          bottom: 20px !important;
          right: 20px !important;
          left: auto !important;
          z-index: 9999 !important;
          background-color: rgba(255,0,0,0.3) !important;
        }
      `}</style>
      <div className="floating-button-container">
      <div className={`space-y-3 transition-all duration-300 ${isOpen ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4 pointer-events-none'}`}>
        <a 
          href="https://wa.link/1rbn3r" 
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center bg-green-500 hover:bg-green-600 text-white px-4 py-3 shadow-lg transition-all duration-300 space-x-2"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="font-medium">WhatsApp</span>
        </a>
        
        <a 
          href="https://www.instagram.com/ivonevelasque.adv/" 
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-4 py-3 shadow-lg transition-all duration-300 space-x-2"
        >
          <Instagram className="h-5 w-5" />
          <span className="font-medium">Instagram</span>
        </a>
      </div>
      
      <button
        onClick={toggleMenu}
        className={`w-14 h-14 bg-[#8D0301] hover:bg-[#AD0F0C] text-white shadow-lg transition-all duration-300 flex items-center justify-center mt-3 ${isOpen ? 'rotate-45' : ''}`}
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
      </div>
    </>
  );
};

export default FloatingButtons;