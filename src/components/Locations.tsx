import React from 'react';
import { MapPin, Clock, Phone, MessageCircle } from 'lucide-react';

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
                  <MapPin className="h-8 w-8 text-[#8D0301] mr-3" />
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {location.city}
                    </h3>
                    {location.isMain && (
                      <span className="text-sm bg-[#8D0301] text-white px-2 py-1 mt-1 inline-block">
                        Escritório Principal
                      </span>
                    )}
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
                  <MessageCircle className="h-4 w-4" />
                  <span>Agendar Consulta neste Escritório</span>
                </a>
              </div>
            ))}
          </div>
          
          <div className="bg-white p-8 shadow-lg max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <Clock className="h-10 w-10 text-[#8D0301] mx-auto mb-3" />
                <h4 className="text-lg font-bold text-gray-900 mb-2">Horário de Atendimento</h4>
                <p className="text-gray-700">Segunda a Sexta</p>
                <p className="text-gray-700">08:30 às 12:00</p>
                <p className="text-gray-700">13:30 às 18:00</p>
              </div>
              
              <div>
                <Phone className="h-10 w-10 text-[#8D0301] mx-auto mb-3" />
                <h4 className="text-lg font-bold text-gray-900 mb-2">Telefone Fixo</h4>
                <a href="tel:+5553323291920" className="text-[#8D0301] hover:text-[#AD0F0C] font-medium">
                  (53) 3232-9192
                </a>
                <p className="text-sm text-gray-600 mt-1">Atendimento nos horários comerciais</p>
              </div>
              
              <div>
                <MessageCircle className="h-10 w-10 text-[#8D0301] mx-auto mb-3" />
                <h4 className="text-lg font-bold text-gray-900 mb-2">WhatsApp</h4>
                <a 
                  href="https://wa.link/1rbn3r" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8D0301] hover:text-[#AD0F0C] font-medium"
                >
                  Falar Agora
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