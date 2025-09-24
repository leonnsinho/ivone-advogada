// Ícones personalizados
const WorkIcon = ({ size = 64, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M20 7h-4V4c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v3H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2zM10 4h4v3h-4V4zm8 15H6v-2h12v2zm0-5H6v-2h12v2zm0-5H6V7h12v2z"
      fill="currentColor"
    />
  </svg>
);

// Ícone personalizado do WhatsApp
const WhatsAppIcon = ({ size = 16, className = "" }) => (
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

const PracticeAreas = () => {
  const workAreas = [
    {
      title: 'Verbas e Rescisões',
      description: 'Defesa em casos de demissão sem pagamento correto das verbas rescisórias. Inclui aviso prévio, 13º salário, férias, FGTS e multas trabalhistas.',
      highlights: ['Verbas Rescisórias', 'Multas e Diferenças', 'Rescisão Indireta']
    },
    {
      title: 'Jornada e Salários',
      description: 'Garantia do pagamento justo de horas extras, adicionais noturnos, insalubridade, periculosidade e equiparação salarial em caso de desvio de função.',
      highlights: ['Horas Extras', 'Adicionais de Insalubridade/Periculosidade', 'Equiparação Salarial']
    },
    {
      title: 'Direitos Violados',
      description: 'Atuação em situações de assédio moral, reconhecimento de vínculo de emprego, estabilidade e indenizações por danos morais e materiais.',
      highlights: ['Assédio Moral', 'Reconhecimento de Vínculo', 'Indenizações']
    }
  ];

  return (
    <section id="areas" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#8D0301] mb-6">
              Direito do Trabalho – Defesa do Trabalhador
            </h2>
            <div className="w-24 h-1 bg-[#AD0F0C] mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Atuamos de forma dedicada e firme na defesa dos trabalhadores que tiveram seus direitos violados. Conhecimento técnico e experiência prática para garantir que você receba tudo o que a lei assegura.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {workAreas.map((area, index) => (
              <div key={index} className="bg-white p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="text-center mb-6">
                  <WorkIcon className="h-16 w-16 text-[#8D0301] mx-auto mb-4" />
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
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Fale com um Especialista</span>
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