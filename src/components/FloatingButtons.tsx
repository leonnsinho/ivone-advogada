import React, { useState } from 'react';
import { MessageCircle, Instagram, X } from 'lucide-react';

const FloatingButtons = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <div id="floating-buttons-unique">
      <div style={{ color: 'white', fontSize: '14px', fontWeight: 'bold' }}>TESTE CANTO DIREITO</div>
    </div>
  );
};

export default FloatingButtons;