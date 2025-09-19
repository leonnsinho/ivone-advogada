import React from 'react';
import { Briefcase, Home, Heart, MessageCircle } from 'lucide-react';

const PracticeAreas = () => {
  const areas = [
    {
      icon: Briefcase,
      title: 'Direito do Trabalho',
      description: 'Defesa completa dos direitos dos trabalhadores, incluindo consultivo e contencioso. Rescisões, horas extras, assédio moral, adicional de insalubridade e demais questões trabalhistas.',
      highlights: ['Consultivo e Contencioso', 'Defesa dos Trabalhadores', 'Rescisões e Verbas']
    },
    {
      icon: Home,
      title: 'Direito Civil',
      description: 'Resolução de conflitos contratuais, direito do consumidor, questões familiares e sucessórias. Atuação em negociações e litígios com foco na melhor solução para o cliente.',
      highlights: ['Conflitos Contratuais', 'Direito do Consumidor', 'Família e Sucessões']
    },
    {
      icon: Heart,
      title: 'Direito da Saúde',
      description: 'Defesa dos direitos dos pacientes e consultoria especializada para profissionais e instituições de saúde. Erro médico, planos de saúde e regulamentação do setor.',
      highlights: ['Direitos dos Pacientes', 'Consultoria Médica', 'Planos de Saúde']
    }
  ];

  return (
    <section id="areas" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#8D0301] mb-6">
              Áreas de Especialização
            </h2>
            <div className="w-24 h-1 bg-[#AD0F0C] mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Atuação especializada com conhecimento técnico e experiência prática 
              para garantir os melhores resultados em cada área do direito.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {areas.map((area, index) => (
              <div key={index} className="bg-white p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="text-center mb-6">
                  <area.icon className="h-16 w-16 text-[#8D0301] mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {area.title}
                  </h3>
                </div>
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  {area.description}
                </p>
                
                <div className="space-y-2 mb-8">
                  {area.highlights.map((highlight, i) => (
                    <div key={i} className="flex items-center">
                      <div className="w-2 h-2 bg-[#AD0F0C] mr-3"></div>
                      <span className="text-sm font-medium text-gray-800">{highlight}</span>
                    </div>
                  ))}
                </div>
                
                <a 
                  href="https://wa.link/1rbn3r" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#8D0301] hover:bg-[#AD0F0C] text-white py-3 px-6 transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Consultar sobre esta área</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;