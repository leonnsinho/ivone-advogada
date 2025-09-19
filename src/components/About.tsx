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
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Ivone Teixeira
              </h3>
              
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
              
              <div className="bg-gray-50 p-6 border-l-4 border-[#8D0301]">
                <p className="text-[#71271B] font-semibold text-lg">
                  "Compromisso com a ética, dedicação total aos casos e busca 
                  incessante pelos melhores resultados para nossos clientes."
                </p>
              </div>
            </div>
            
            <div className="grid gap-6">
              <div className="bg-gray-50 p-6">
                <div className="flex items-center mb-4">
                  <Award className="h-8 w-8 text-[#8D0301] mr-3" />
                  <h4 className="text-xl font-bold text-gray-900">Experiência Comprovada</h4>
                </div>
                <p className="text-gray-700">
                  Anos de experiência em direito trabalhista, civil e da saúde, 
                  com histórico sólido de casos bem-sucedidos.
                </p>
              </div>
              
              <div className="bg-gray-50 p-6">
                <div className="flex items-center mb-4">
                  <Users className="h-8 w-8 text-[#8D0301] mr-3" />
                  <h4 className="text-xl font-bold text-gray-900">Atendimento Personalizado</h4>
                </div>
                <p className="text-gray-700">
                  Cada cliente recebe atenção individual e estratégias 
                  jurídicas personalizadas para sua situação específica.
                </p>
              </div>
              
              <div className="bg-gray-50 p-6">
                <div className="flex items-center mb-4">
                  <Target className="h-8 w-8 text-[#8D0301] mr-3" />
                  <h4 className="text-xl font-bold text-gray-900">Foco em Resultados</h4>
                </div>
                <p className="text-gray-700">
                  Abordagem estratégica e eficiente, priorizando soluções 
                  rápidas e eficazes para cada demanda jurídica.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;