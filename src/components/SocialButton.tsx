import { useState } from 'react';
import { MessageCircle, Instagram, X } from 'lucide-react';

const SocialButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      zIndex: 50000
    }}>
      {/* Menu items */}
      {isOpen && (
        <div style={{
          position: 'absolute',
          bottom: '70px',
          right: '0px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px'
        }}>
          <a 
            href="https://wa.link/1rbn3r" 
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#22c55e',
              color: 'white',
              padding: '12px 16px',
              borderRadius: '8px',
              textDecoration: 'none',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              transition: 'all 0.3s',
              gap: '8px'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#16a34a'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#22c55e'}
          >
            <MessageCircle size={20} />
            <span>WhatsApp</span>
          </a>
          
          <a 
            href="https://www.instagram.com/ivonevelasque.adv/" 
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              background: 'linear-gradient(45deg, #a855f7, #ec4899)',
              color: 'white',
              padding: '12px 16px',
              borderRadius: '8px',
              textDecoration: 'none',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              transition: 'all 0.3s',
              gap: '8px'
            }}
          >
            <Instagram size={20} />
            <span>Instagram</span>
          </a>
        </div>
      )}
      
      {/* Main button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '56px',
          height: '56px',
          backgroundColor: '#8D0301',
          color: 'white',
          border: 'none',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          cursor: 'pointer',
          transition: 'all 0.3s',
          transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)'
        }}
        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#AD0F0C'}
        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#8D0301'}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </div>
  );
};

export default SocialButton;