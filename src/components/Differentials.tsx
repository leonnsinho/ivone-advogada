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
    <section className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-14 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#8D0301] mb-4 sm:mb-6 px-2">
              Por Que Escolher Nossa Advocacia?
            </h2>
            <div className="w-16 sm:w-20 md:w-24 h-1 bg-[#AD0F0C] mx-auto mb-4 sm:mb-6"></div>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-4 leading-relaxed">
              Combinamos experiência, dedicação e estratégia para oferecer 
              o melhor atendimento jurídico com foco nos seus resultados.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-12">
            {differentials.map((item, index) => (
              <div key={index} className="text-center group hover:transform hover:scale-105 transition-all duration-300">
                <div className="bg-gray-50 p-6 sm:p-8 mb-4 group-hover:bg-[#8D0301]/5 transition-colors duration-300 rounded-lg sm:rounded-none">
                  <item.icon className="h-10 w-10 sm:h-12 sm:w-12 text-[#8D0301] mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3 px-2">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed px-2">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <div className="bg-[#8D0301]/5 p-6 sm:p-8 max-w-4xl mx-auto rounded-lg">
              <h3 className="text-xl sm:text-2xl font-bold text-[#8D0301] mb-3 sm:mb-4 px-2">
                Orientação Jurídica Abrangente
              </h3>
              <p className="text-base sm:text-lg text-gray-700 mb-4 sm:mb-6 px-2 leading-relaxed">
                Nossa abordagem combina conhecimento técnico especializado com 
                negociações estratégicas e processos administrativos eficientes, 
                sempre priorizando a excelência no atendimento e a busca pelos 
                melhores resultados para nossos clientes.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-8 text-xs sm:text-sm text-gray-600">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-[#AD0F0C] mr-2 flex-shrink-0"></div>
                  <span>Consultivo e Contencioso</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-[#AD0F0C] mr-2 flex-shrink-0"></div>
                  <span>Negociações Estratégicas</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-[#AD0F0C] mr-2 flex-shrink-0"></div>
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