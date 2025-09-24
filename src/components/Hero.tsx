import React, { useState, useEffect } from 'react';

// Ícone personalizado do WhatsApp
const WhatsAppIcon = ({ size = 24, className = "" }) => (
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

const Hero = () => {
  const [isOnline, setIsOnline] = useState(false);

  useEffect(() => {
    const checkBusinessHours = () => {
      const now = new Date();
      const currentDay = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
      const currentTime = now.getHours() * 60 + now.getMinutes(); // Convert to minutes
      
      // Monday to Friday (1-5)
      if (currentDay >= 1 && currentDay <= 5) {
        const morningStart = 8 * 60 + 30; // 08:30
        const morningEnd = 12 * 60; // 12:00
        const afternoonStart = 13 * 60 + 30; // 13:30
        const afternoonEnd = 18 * 60; // 18:00
        
        const isInMorningShift = currentTime >= morningStart && currentTime <= morningEnd;
        const isInAfternoonShift = currentTime >= afternoonStart && currentTime <= afternoonEnd;
        
        setIsOnline(isInMorningShift || isInAfternoonShift);
      } else {
        setIsOnline(false);
      }
    };

    // Check immediately
    checkBusinessHours();
    
    // Check every minute
    const interval = setInterval(checkBusinessHours, 60000);
    
    return () => clearInterval(interval);
  }, []);
  return (
    <section id="inicio" className="relative py-28 sm:py-36 md:py-40 lg:py-20 lg:min-h-screen lg:flex lg:items-center bg-gradient-to-br from-[#8D0301] via-[#71271B] to-[#AD0F0C] pt-28 sm:pt-32 md:pt-24 lg:pt-16">
      <div className="absolute inset-0 bg-black/20"></div>
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-white">
          
          {/* Logo apenas em mobile */}
          <div className="lg:hidden mb-6 sm:mb-8">
            <img 
              src="/logo1.png" 
              alt="Ivone Velasque Advogada" 
              className="h-16 sm:h-20 w-auto mx-auto object-contain"
            />
          </div>
          
          <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight px-2">
            Advogado Trabalhista no Rio Grande do Sul
          </h1>
          
          <p className="text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl mb-6 sm:mb-8 text-white/90 max-w-3xl mx-auto leading-relaxed px-2 sm:px-4">
            Foi Demitido ou Teve Seus Direitos Trabalhistas Desrespeitados? Somos Especialistas em Direito do Trabalho. Atuamos na defesa do trabalhador para garantir verbas rescisórias, horas extras, reconhecimento de vínculo, adicionais e indenizações devidas.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-6 justify-center items-center px-2 sm:px-4 mb-6 sm:mb-8">
            <div className="relative w-full sm:w-auto">
              <a 
                href="https://wa.link/1rbn3r" 
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-[#8D0301] hover:bg-gray-100 px-4 sm:px-6 md:px-8 py-3 sm:py-4 text-sm sm:text-base md:text-lg font-semibold transition-all duration-300 flex items-center justify-center space-x-2 sm:space-x-3 rounded-lg w-full sm:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
                <span className="text-center">Fale Agora com um Advogado Especialista</span>
              </a>
              {isOnline && (
                <div className="absolute -top-2 -right-2 sm:-top-3 sm:-right-3 bg-green-400 text-white text-xs font-medium px-2 py-1 rounded-full shadow-md whitespace-nowrap">
                  <div className="flex items-center space-x-1">
                    <div className="w-1.5 h-1.5 bg-white rounded-full opacity-90" style={{
                      animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
                    }}></div>
                    <span>Online</span>
                  </div>
                </div>
              )}
            </div>
            
            <div className="text-white/80 text-center">
              <p className="text-xs sm:text-sm">Atendimento personalizado, direto com Advogado Especialista.</p>
              <p className="font-semibold text-xs sm:text-sm md:text-base">De segunda a sexta, das 8h às 18h.</p>
            </div>
          </div>
          
          <div className="text-white/60 px-2 sm:px-4">
            <p className="text-xs sm:text-sm">
              Formada em Ciências Jurídicas pela FURG • Sócia-fundadora Velasque & Osório Advogados
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;