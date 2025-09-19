import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

// Ícone personalizado do Google
const GoogleIcon = ({ size = 24, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      fill="#EA4335"
    />
  </svg>
);

const Reviews = () => {
  const [currentReview, setCurrentReview] = useState(0);
  
  // Dados das avaliações reais do Google
  const reviews = [
    {
      id: 1,
      name: "Diego Luis Iankowski",
      rating: 5,
      date: "2 meses atrás",
      text: "Experiência muito boa, por esse atendimento ótimo que sou cliente a mais dez anos do escritório."
    },
    {
      id: 2,
      name: "Giovani Carlos Soares Bareno",
      rating: 5,
      date: "1 mês atrás",
      text: "Sou cliente deles faz mais de 25 anos, e sempre com os meus objetivos alcançados, pelo escritório, Velasque & Osório Advogados."
    },
    {
      id: 3,
      name: "Juliana Fernandes",
      rating: 5,
      date: "3 meses atrás",
      text: "Melhor atendimento! Respondem de imediato e tiram todas dúvidas."
    },
    {
      id: 4,
      name: "Ricardo Henriques",
      rating: 5,
      date: "4 meses atrás",
      text: "Excelente profissionais nunca dessistem de um processo seja ele qual for, atendimento excelente...."
    },
    {
      id: 5,
      name: "Matheus Belotti",
      rating: 5,
      date: "5 meses atrás",
      text: "Excelente escritório, atendimento excelente e comprometimento com o cliente sempre com honestidade"
    },
    {
      id: 6,
      name: "Cleber Gondran",
      rating: 5,
      date: "6 meses atrás",
      text: "A quase 20 anos, ganhamos duas causas trabalhistas, nunca perdemos ou negociamos pra menores valores, excelente escritório de advocacia!"
    },
    {
      id: 7,
      name: "Fernanda Rocha",
      rating: 5,
      date: "11 meses atrás",
      text: "Maravilhosa!! A Advogada Ivone e toda equipe mto atenciosos e entendem muito de tudo!! São experientes! Promovem a segurança e a confiança em qualquer caso."
    }
  ];

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  // Auto-play do carrossel
  useEffect(() => {
    const interval = setInterval(nextReview, 5000);
    return () => clearInterval(interval);
  }, []);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-5 w-5 ${
          i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section id="depoimentos" className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <div className="flex flex-col sm:flex-row items-center justify-center mb-4 space-y-2 sm:space-y-0 sm:space-x-3">
              <GoogleIcon size={28} className="sm:mr-0" />
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#8D0301] text-center">
                Avaliações Google
              </h2>
            </div>
            
            {/* Classificação geral */}
            <div className="flex flex-col sm:flex-row items-center justify-center mb-4 space-y-2 sm:space-y-0 sm:space-x-2">
              <div className="flex items-center space-x-2">
                <div className="flex items-center">
                  {renderStars(5)}
                </div>
                <span className="text-xl sm:text-2xl md:text-3xl font-bold text-[#8D0301]">5.0</span>
              </div>
              <span className="text-sm sm:text-base md:text-lg text-gray-600">
                Mais de 110 avaliações
              </span>
            </div>
            
            <div className="w-16 sm:w-20 md:w-24 h-1 bg-[#AD0F0C] mx-auto mb-4 sm:mb-6"></div>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 px-2 sm:px-4">
              Veja o que nossos clientes dizem sobre nosso trabalho
            </p>
          </div>
          
            <div className="relative">
            {/* Carrossel */}
            <div className="overflow-hidden">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentReview * 100}%)` }}
              >
                {reviews.map((review) => (
                  <div key={review.id} className="w-full flex-shrink-0 px-2 sm:px-4 md:px-8">
                    <div className="bg-gray-50 p-4 sm:p-6 md:p-8 shadow-lg text-center max-w-3xl mx-auto">
                      <div className="flex justify-center mb-3 sm:mb-4">
                        {renderStars(review.rating)}
                      </div>
                      
                      <blockquote className="text-sm sm:text-base md:text-lg text-gray-800 mb-4 sm:mb-6 leading-relaxed italic px-2">
                        "{review.text}"
                      </blockquote>
                      
                      <div className="text-center">
                        <p className="font-semibold text-gray-900 text-sm sm:text-base md:text-lg">
                          {review.name}
                        </p>
                        <p className="text-xs sm:text-sm text-gray-500 mt-1">
                          {review.date}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>            {/* Botões de navegação */}
            <button
              onClick={prevReview}
              className="absolute left-1 sm:left-2 md:left-4 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-50 text-[#8D0301] p-2 sm:p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-10"
              aria-label="Avaliação anterior"
            >
              <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
            </button>
            
            <button
              onClick={nextReview}
              className="absolute right-1 sm:right-2 md:right-4 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-50 text-[#8D0301] p-2 sm:p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-10"
              aria-label="Próxima avaliação"
            >
              <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
            </button>
            
            {/* Indicadores */}
            <div className="flex justify-center mt-4 sm:mt-6 md:mt-8 space-x-1 sm:space-x-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentReview(index)}
                  className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                    index === currentReview
                      ? 'bg-[#8D0301] scale-125'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Ir para avaliação ${index + 1}`}
                />
              ))}
            </div>
          </div>
          
          {/* Call to action */}
          <div className="text-center mt-6 sm:mt-8 md:mt-12">
            <div className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-3 sm:gap-4 mb-4 sm:mb-6 px-2">
              <a
                href="https://g.page/r/CQFXAF7T4rQEEB0/review"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-white border-2 border-[#8D0301] text-[#8D0301] hover:bg-[#8D0301] hover:text-white px-4 sm:px-6 md:px-8 py-3 sm:py-4 transition-all duration-300 space-x-2 font-semibold text-sm sm:text-base"
              >
                <GoogleIcon size={16} className="sm:w-5 sm:h-5" />
                <span>Ver Todas as Avaliações</span>
              </a>
              
              <a
                href="https://wa.link/1rbn3r"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-[#8D0301] hover:bg-[#AD0F0C] text-white px-4 sm:px-6 md:px-8 py-3 sm:py-4 transition-all duration-300 space-x-2 font-semibold text-sm sm:text-base"
              >
                <span>Agende sua Consulta</span>
              </a>
            </div>
            
            <p className="text-xs sm:text-sm md:text-base text-gray-600 px-2">
              Junte-se aos nossos mais de 110 clientes satisfeitos!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;