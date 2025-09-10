import React from "react";

export default function Hero() {
  // Función para scroll suave a paquetes
  const scrollToPaquetes = () => {
    const element = document.getElementById('paquetes');
    if (element) {
      const navbarHeight = 80;
      const elementPosition = element.offsetTop - navbarHeight;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  // Función para abrir GitHub
  const openGitHub = () => {
    window.open('https://github.com/Stephania00', '_blank', 'noopener,noreferrer');
  };

  return (
    <section 
      id="hero" 
      className="min-h-screen bg-gradient-to-br from-[#3975FF] via-[#4B2E83] to-cyan-400 flex items-center justify-center text-white relative overflow-hidden pt-20"
    >
      {/* Elementos decorativos - SIN cambios de color */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="hidden md:block absolute top-20 right-20 w-32 h-32 border border-white/20 rounded-lg rotate-12 animate-pulse"></div>
        <div className="hidden sm:block absolute bottom-40 left-20 w-24 h-24 border border-white/30 rounded-full animate-bounce"></div>
        <div className="hidden lg:block absolute top-1/2 right-1/3 w-16 h-16 bg-white/10 rounded-full blur-sm animate-float"></div>
        
        {/* Red de conexiones - Todo en blanco como antes */}
        <svg className="hidden lg:block absolute top-1/4 right-1/4 w-64 h-64 opacity-20" viewBox="0 0 200 200">
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          <circle cx="50" cy="50" r="3" fill="white"/>
          <circle cx="150" cy="100" r="3" fill="white"/>
          <circle cx="100" cy="150" r="3" fill="white"/>
          <line x1="50" y1="50" x2="150" y2="100" stroke="white" strokeWidth="1"/>
          <line x1="150" y1="100" x2="100" y2="150" stroke="white" strokeWidth="1"/>
        </svg>
      </div>
      
      <div className="container mx-auto px-6 sm:px-8 text-center relative z-10 py-16">

        {/* Título - REDUCIDO en tamaños */}
        <h1 className="font-montserrat text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight max-w-5xl mx-auto">
          Tu landing trabaja <span className="text-orange-400 font-extrabold">24/7</span><br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-white">
          tú recuperas tu tiempo
          </span>
        </h1>
        
        {/* Subtítulo - También reducido */}
        <p className="font-montserrat text-base sm:text-lg md:text-xl mb-12 max-w-4xl mx-auto text-white/90 leading-relaxed">
          Landing automatizada que capta, organiza y da seguimiento a tus leads mientras tú te enfocas en enseñar.<br />
          <span className="font-semibold">Ahorra tiempo, reduce errores, proyecta profesionalismo.</span>
        </p>
        
        {/* CTAs - SOLO agregué onClick */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <button 
            onClick={scrollToPaquetes}
            className="font-montserrat w-full sm:w-auto cta-primary px-8 py-4 text-lg font-semibold rounded-xl shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Quiero mi landing inteligente
          </button>
          
          <button 
            onClick={openGitHub}
            className="font-montserrat w-full sm:w-auto cta-secondary px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300"
          >
            Ver proyectos realizados
          </button>
        </div>
      </div>
    </section>
  );
}



