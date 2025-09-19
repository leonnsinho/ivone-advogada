import React, { useState } from 'react';
import { MessageCircle, Instagram, X } from 'lucide-react';

const FloatingButtons = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <style>{`
        #floating-buttons-unique {
          position: fixed !important;
          bottom: 20px !important;
          right: 20px !important;
          left: unset !important;
          top: unset !important;
          z-index: 99999 !important;
          background-color: rgba(255,0,0,0.5) !important;
          width: 60px !important;
          height: 60px !important;
          transform: none !important;
          margin: 0 !important;
          padding: 0 !important;
        }
      `}</style>
      <div id="floating-buttons-unique">
        <div style={{ color: 'white', fontSize: '12px' }}>TESTE</div>
      </div>
    </>
  );
};

export default FloatingButtons;