import React from 'react';
import { MessageCircle } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-[#8D0301] via-[#71271B] to-[#AD0F0C]">
      <div className="absolute inset-0 bg-black/20"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-white">
          <div className="mb-8">
            <img 
              src="/logo1.png" 
              alt="Ivone Teixeira Advogada" 
              className="h-24 w-auto mx-auto mb-6 object-contain"
            />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Defenda Seus
            <span className="block text-white/90">Direitos</span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto leading-relaxed">
            Especialista em <strong>Direito do Trabalho</strong>, <strong>Civil</strong> e <strong>da Saúde</strong>. 
            Orientação jurídica abrangente com foco em resultados rápidos e eficazes.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="https://wa.link/1rbn3r" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#8D0301] hover:bg-gray-100 px-8 py-4 text-lg font-semibold transition-all duration-300 flex items-center space-x-3"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Agendar Consulta via WhatsApp</span>
            </a>
            
            <div className="text-white/80 text-center">
              <p className="text-sm">Atendimento personalizado</p>
              <p className="font-semibold">Segunda a Sexta: 08:30 às 18:00</p>
            </div>
          </div>
          
          <div className="mt-12 text-white/60">
            <p className="text-sm">
              Formada em Ciências Jurídicas pela FURG • Sócia-fundadora Velasque & Osório Advogados
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;