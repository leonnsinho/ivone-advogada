import React from 'react';
import { Award, Users, Target } from 'lucide-react';

const About = () => {
  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#8D0301] mb-6">
              Sobre a Advogada
            </h2>
            <div className="w-24 h-1 bg-[#AD0F0C] mx-auto"></div>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-12 items-start">
            {/* Foto da Advogada */}
            <div className="lg:col-span-1">
              <div className="relative">
                <img 
                  src="/ivone sem fundo.png" 
                  alt="Ivone Teixeira - Advogada OAB/RS 29.498" 
                  className="w-full mx-auto rounded-lg object-cover"
                  style={{ 
                    aspectRatio: '3/4',
                    objectPosition: 'center top',
                    transform: 'translateY(-2px)',
                    minWidth: '400px'
                  }}
                />
                <div className="absolute -bottom-6 -right-6 bg-[#8D0301] text-white p-4 rounded-lg shadow-lg">
                  <p className="font-bold text-sm">OAB/RS</p>
                  <p className="text-xl font-bold">29.498</p>
                </div>
              </div>
            </div>
            
            {/* Informações da Advogada */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h3 className="text-3xl font-bold text-[#8D0301] mb-4">
                  Ivone Teixeira
                </h3>
                <p className="text-lg text-gray-600 mb-6">
                  Advogada • Sócia-fundadora Velasque & Osório Advogados
                </p>
              </div>
              
              <p className="text-lg text-gray-700 leading-relaxed">
                Formada em <strong>Ciências Jurídicas pela FURG</strong> e inscrita na 
                <strong> OAB/RS sob o número 29.498</strong>, sou sócia-fundadora do escritório 
                Velasque & Osório Advogados Associados, em parceria com Vilson Osório.
              </p>
              
              <p className="text-lg text-gray-700 leading-relaxed">
                Minha atuação é focada na <strong>defesa dos direitos dos clientes</strong> 
                através de orientação jurídica abrangente, negociações estratégicas e 
                processos administrativos com excelência e agilidade na obtenção de resultados.
              </p>
              
              <div className="bg-gradient-to-r from-[#8D0301]/10 to-[#AD0F0C]/5 p-6 rounded-lg border-l-4 border-[#8D0301]">
                <p className="text-[#71271B] font-semibold text-lg italic">
                  "Compromisso com a ética, dedicação total aos casos e busca 
                  incessante pelos melhores resultados para nossos clientes."
                </p>
              </div>
              
              {/* Cards de Características */}
              <div className="grid md:grid-cols-3 gap-4 mt-8">
                <div className="bg-white p-4 rounded-lg shadow-md border border-gray-100">
                  <div className="flex items-center mb-3">
                    <Award className="h-6 w-6 text-[#8D0301] mr-2" />
                    <h4 className="font-bold text-gray-900 text-sm">Experiência</h4>
                  </div>
                  <p className="text-gray-600 text-sm">
                    Histórico sólido em direito trabalhista, civil e da saúde.
                  </p>
                </div>
                
                <div className="bg-white p-4 rounded-lg shadow-md border border-gray-100">
                  <div className="flex items-center mb-3">
                    <Users className="h-6 w-6 text-[#8D0301] mr-2" />
                    <h4 className="font-bold text-gray-900 text-sm">Personalizado</h4>
                  </div>
                  <p className="text-gray-600 text-sm">
                    Atenção individual e estratégias específicas para cada cliente.
                  </p>
                </div>
                
                <div className="bg-white p-4 rounded-lg shadow-md border border-gray-100">
                  <div className="flex items-center mb-3">
                    <Target className="h-6 w-6 text-[#8D0301] mr-2" />
                    <h4 className="font-bold text-gray-900 text-sm">Resultados</h4>
                  </div>
                  <p className="text-gray-600 text-sm">
                    Foco em soluções rápidas e eficazes para cada demanda.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;