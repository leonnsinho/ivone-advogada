import React from 'react';
import { MessageCircle, Phone, Mail, Scale } from 'lucide-react';

const Contact = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-[#8D0301] via-[#71271B] to-[#AD0F0C] text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Scale className="h-16 w-16 mx-auto mb-6 text-white/90" />
          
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
              <MessageCircle className="h-6 w-6" />
              <span>Consulta Jurídica Imediata</span>
            </a>
            
            <a 
              href="tel:+5553323291920" 
              className="border-2 border-white text-white hover:bg-white hover:text-[#8D0301] py-6 px-8 transition-all duration-300 flex items-center justify-center space-x-3 text-lg font-semibold"
            >
              <Phone className="h-6 w-6" />
              <span>Ligar Agora: (53) 3232-9192</span>
            </a>
          </div>
          
          <div className="bg-white/10 p-8 backdrop-blur-sm">
            <h3 className="text-2xl font-bold mb-6">Informações de Contato</h3>
            
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <MessageCircle className="h-8 w-8 mx-auto mb-3 text-white/90" />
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
                <Phone className="h-8 w-8 mx-auto mb-3 text-white/90" />
                <p className="font-semibold mb-1">Telefone</p>
                <a 
                  href="tel:+5553323291920" 
                  className="text-white/80 hover:text-white transition-colors"
                >
                  (53) 3232-9192
                </a>
              </div>
              
              <div>
                <Mail className="h-8 w-8 mx-auto mb-3 text-white/90" />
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
              <strong>Ivone Teixeira</strong> • OAB/RS 29.498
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