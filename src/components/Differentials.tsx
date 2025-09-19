import React from 'react';
import { CheckCircle, Clock, Shield, Star } from 'lucide-react';

const Differentials = () => {
  const differentials = [
    {
      icon: CheckCircle,
      title: 'Experiência Comprovada',
      description: 'Anos de atuação jurídica com histórico sólido de casos bem-sucedidos nas mais diversas áreas do direito.'
    },
    {
      icon: Clock,
      title: 'Resultados Rápidos',
      description: 'Processos administrativos e negociações estratégicas focadas na agilidade e eficiência na obtenção de resultados.'
    },
    {
      icon: Shield,
      title: 'Ética e Confiança',
      description: 'Compromisso total com a ética profissional, transparência e dedicação integral aos interesses do cliente.'
    },
    {
      icon: Star,
      title: 'Atendimento Personalizado',
      description: 'Cada cliente recebe atenção individual com estratégias jurídicas personalizadas para sua situação específica.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#8D0301] mb-6">
              Por Que Escolher Nossa Advocacia?
            </h2>
            <div className="w-24 h-1 bg-[#AD0F0C] mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Combinamos experiência, dedicação e estratégia para oferecer 
              o melhor atendimento jurídico com foco nos seus resultados.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {differentials.map((item, index) => (
              <div key={index} className="text-center group hover:transform hover:scale-105 transition-all duration-300">
                <div className="bg-gray-50 p-8 mb-4 group-hover:bg-[#8D0301]/5 transition-colors duration-300">
                  <item.icon className="h-12 w-12 text-[#8D0301] mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <div className="bg-[#8D0301]/5 p-8 max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-[#8D0301] mb-4">
                Orientação Jurídica Abrangente
              </h3>
              <p className="text-lg text-gray-700 mb-6">
                Nossa abordagem combina conhecimento técnico especializado com 
                negociações estratégicas e processos administrativos eficientes, 
                sempre priorizando a excelência no atendimento e a busca pelos 
                melhores resultados para nossos clientes.
              </p>
              <div className="flex items-center justify-center space-x-8 text-sm text-gray-600">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-[#AD0F0C] mr-2"></div>
                  <span>Consultivo e Contencioso</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-[#AD0F0C] mr-2"></div>
                  <span>Negociações Estratégicas</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-[#AD0F0C] mr-2"></div>
                  <span>Processos Administrativos</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Differentials;