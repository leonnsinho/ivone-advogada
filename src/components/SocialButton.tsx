import { useState, useEffect } from 'react';
import { Instagram, X } from 'lucide-react';

// Ícone personalizado do WhatsApp
const WhatsAppIcon = ({ size = 20, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"
      fill="currentColor"
    />
  </svg>
);

const SocialButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isOnRedSection, setIsOnRedSection] = useState(false);

  useEffect(() => {
    // Adiciona as animações CSS ao documento se ainda não existem
    if (!document.getElementById('social-button-animations')) {
      const style = document.createElement('style');
      style.id = 'social-button-animations';
      style.textContent = `
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px) scale(0.8);
          }
          to {
            opacity: 1;
            transform: translateY(0px) scale(1);
          }
        }
        
        @keyframes bounceIn {
          0% {
            opacity: 0;
            transform: translateY(30px) scale(0.3);
          }
          50% {
            transform: translateY(-5px) scale(1.1);
          }
          100% {
            opacity: 1;
            transform: translateY(0px) scale(1);
          }
        }
      `;
      document.head.appendChild(style);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.querySelector('section:first-of-type');
      const contactSection = document.querySelector('section:last-of-type');
      
      if (heroSection && contactSection) {
        const heroRect = heroSection.getBoundingClientRect();
        const contactRect = contactSection.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        // Verifica se está na seção Hero (topo visível) ou Contact (parte visível)
        const isInHero = heroRect.top <= windowHeight && heroRect.bottom >= 0;
        const isInContact = contactRect.top <= windowHeight && contactRect.bottom >= 0;
        
        setIsOnRedSection(isInHero || isInContact);
      }
    };

    // Executa na montagem e no scroll
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cores dinâmicas baseadas na seção
  const buttonColors = isOnRedSection 
    ? {
        background: 'white',
        color: '#8D0301',
        hoverBackground: '#f3f4f6',
        hoverColor: '#AD0F0C'
      }
    : {
        background: '#8D0301',
        color: 'white', 
        hoverBackground: '#AD0F0C',
        hoverColor: 'white'
      };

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
              transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
              gap: '8px',
              transform: 'translateY(0px) scale(1)',
              opacity: 1,
              animation: 'slideInUp 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) 0.1s both'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#16a34a';
              e.currentTarget.style.transform = 'translateY(-2px) scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#22c55e';
              e.currentTarget.style.transform = 'translateY(0px) scale(1)';
            }}
          >
            <WhatsAppIcon size={20} />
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
              transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
              gap: '8px',
              transform: 'translateY(0px) scale(1)',
              opacity: 1,
              animation: 'slideInUp 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s both'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px) scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0px) scale(1)';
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
          backgroundColor: buttonColors.background,
          color: buttonColors.color,
          border: 'none',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          cursor: 'pointer',
          transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
          transform: isOpen ? 'rotate(135deg) scale(1.1)' : 'rotate(0deg) scale(1)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = buttonColors.hoverBackground;
          e.currentTarget.style.color = buttonColors.hoverColor;
          e.currentTarget.style.transform = isOpen 
            ? 'rotate(135deg) scale(1.2)' 
            : 'rotate(0deg) scale(1.1)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = buttonColors.background;
          e.currentTarget.style.color = buttonColors.color;
          e.currentTarget.style.transform = isOpen 
            ? 'rotate(135deg) scale(1.1)' 
            : 'rotate(0deg) scale(1)';
        }}
      >
        {isOpen ? <X size={24} /> : <WhatsAppIcon size={24} />}
      </button>
    </div>
  );
};

export default SocialButton;