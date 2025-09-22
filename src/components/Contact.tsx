// Ícones personalizados para contato
const PhoneIcon = ({ size = 24, className = "" }) => (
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

const EmailIcon = ({ size = 32, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"
      fill="currentColor"
    />
  </svg>
);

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

const Contact = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-[#8D0301] via-[#71271B] to-[#AD0F0C] text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <img 
            src="/isotipo.png" 
            alt="Ivone Teixeira Velasque Advogada" 
            className="h-16 w-16 mx-auto mb-6 object-contain opacity-90"
          />
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Precisa de Ajuda Jurídica?
          </h2>
          
          <p className="text-xl mb-8 text-white/90 leading-relaxed">
            Não deixe suas dúvidas jurídicas sem resposta. Entre em contato agora 
            e receba orientação especializada para resolver sua situação.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <a 
              href="https://wa.link/1rbn3r" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#8D0301] hover:bg-gray-100 py-6 px-8 transition-all duration-300 flex items-center justify-center space-x-3 text-lg font-semibold"
            >
              <WhatsAppIcon className="h-6 w-6" />
              <span>Consulta Jurídica Imediata</span>
            </a>
            
            <a 
              href="tel:+5553323291920" 
              className="border-2 border-white text-white hover:bg-white hover:text-[#8D0301] py-6 px-8 transition-all duration-300 flex items-center justify-center space-x-3 text-lg font-semibold"
            >
              <PhoneIcon className="h-6 w-6" />
              <span>Ligar Agora: (53) 3232-9192</span>
            </a>
          </div>
          
          <div className="bg-white/10 p-8 backdrop-blur-sm">
            <h3 className="text-2xl font-bold mb-6">Informações de Contato</h3>
            
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <WhatsAppIcon className="h-8 w-8 mx-auto mb-3 text-white/90" />
                <p className="font-semibold mb-1">WhatsApp</p>
                <a 
                  href="https://wa.link/1rbn3r" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Falar com Especialista
                </a>
              </div>
              
              <div>
                <PhoneIcon className="h-8 w-8 mx-auto mb-3 text-white/90" />
                <p className="font-semibold mb-1">Telefone</p>
                <a 
                  href="tel:+5553323291920" 
                  className="text-white/80 hover:text-white transition-colors"
                >
                  (53) 3232-9192
                </a>
              </div>
              
              <div>
                <EmailIcon className="h-8 w-8 mx-auto mb-3 text-white/90" />
                <p className="font-semibold mb-1">E-mail</p>
                <a 
                  href="mailto:escritorio@velasqueadvogados.com.br" 
                  className="text-white/80 hover:text-white transition-colors text-sm"
                >
                  escritorio@velasqueadvogados.com.br
                </a>
              </div>
            </div>
          </div>
          
          <div className="mt-8 text-white/80">
            <p className="mb-2">
              <strong>Ivone Velasque</strong> • OAB/RS 29.498
            </p>
            <p>
              Sócia-fundadora Velasque & Osório Advogados Associados
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;