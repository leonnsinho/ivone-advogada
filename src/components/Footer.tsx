const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8 pb-24 sm:pb-8">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center space-y-6">
          {/* Copyright centralizado no topo */}
          <div className="text-center">
            <p className="text-gray-300 text-xs sm:text-sm">
              © {new Date().getFullYear()} Velasque & Osório Advogados Associados.
            </p>
            <p className="text-gray-300 text-xs sm:text-sm mt-1">
              Todos os direitos reservados.
            </p>
          </div>
          
          {/* Designed by na parte inferior */}
          <div className="text-gray-400 text-center">
            <p className="text-xs sm:text-sm">
              Designed by{' '}
              <a 
                href="https://stormcore.com.br" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white hover:text-[#8D0301] transition-colors duration-300 font-medium"
              >
                StormCore
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;