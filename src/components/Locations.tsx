// Ícones personalizados para localização
const LocationIcon = ({ size = 32, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
      fill="currentColor"
    />
  </svg>
);

const TimeIcon = ({ size = 40, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"
      fill="currentColor"
    />
  </svg>
);

const PhoneIcon = ({ size = 40, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M6.62 10.79c1.44 2.83 3.76 5.15 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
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

const Locations = () => {
  const locations = [
    {
      city: 'Rio Grande/RS',
      address: 'Rua General Câmara n° 287',
      cep: 'CEP: 96200-320',
      isMain: true
    },
    {
      city: 'Porto Alegre/RS',  
      address: 'Rua Padre Chagas n° 66 - Moinhos de Vento',
      cep: 'CEP: 90570-080',
      isMain: false
    }
  ];

  return (
    <section id="localizacao" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#8D0301] mb-6">
              Localização dos Escritórios
            </h2>
            <div className="w-24 h-1 bg-[#AD0F0C] mx-auto mb-6"></div>
            <p className="text-xl text-gray-600">
              Atendimento presencial em Rio Grande e Porto Alegre para sua comodidade.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {locations.map((location, index) => (
              <div key={index} className="bg-white p-8 shadow-lg">
                <div className="flex items-center mb-4">
                  <LocationIcon className="h-8 w-8 text-[#8D0301] mr-3" />
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {location.city}
                    </h3>
                  </div>
                </div>
                
                <div className="space-y-2 mb-6">
                  <p className="text-gray-700 font-medium">{location.address}</p>
                  <p className="text-gray-600">{location.cep}</p>
                </div>
                
                <a 
                  href="https://wa.link/1rbn3r" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#8D0301] hover:bg-[#AD0F0C] text-white py-3 px-6 transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                                    <span>Fale com um Especialista neste Escritório</span>
                </a>
              </div>
            ))}
          </div>
          
          <div className="bg-white p-8 shadow-lg max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <TimeIcon className="h-10 w-10 text-[#8D0301] mx-auto mb-3" />
                <h4 className="text-lg font-bold text-gray-900 mb-2">Horário de Atendimento</h4>
                <p className="text-gray-700">Segunda a Sexta</p>
                <p className="text-gray-700">08:30 às 12:00</p>
                <p className="text-gray-700">13:30 às 18:00</p>
              </div>
              
              <div>
                <PhoneIcon className="h-10 w-10 text-[#8D0301] mx-auto mb-3" />
                <h4 className="text-lg font-bold text-gray-900 mb-2">Telefone Fixo</h4>
                <a href="tel:+5553323291920" className="text-[#8D0301] hover:text-[#AD0F0C] font-medium">
                  (53) 3232-9192
                </a>
                <p className="text-sm text-gray-600 mt-1">Atendimento nos horários comerciais</p>
              </div>
              
              <div>
                <WhatsAppIcon className="h-10 w-10 text-[#8D0301] mx-auto mb-3" />
                <h4 className="text-lg font-bold text-gray-900 mb-2">WhatsApp</h4>
                <a 
                  href="https://wa.link/1rbn3r" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8D0301] hover:text-[#AD0F0C] font-medium"
                >
                  Fale com um Especialista neste Escritório
                </a>
                <p className="text-sm text-gray-600 mt-1">Resposta mais rápida</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Locations;