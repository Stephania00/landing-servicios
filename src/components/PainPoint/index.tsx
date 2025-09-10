import React from "react";

function PainPoint() {
  // ✅ Agregar la función de scroll
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navbarHeight = 80;
      const elementPosition = element.offsetTop - navbarHeight;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="solucion" className="w-full py-20 bg-gray-50 relative overflow-hidden">
      {/* Elementos decorativos sutiles como en el Hero */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <div className="hidden md:block absolute top-10 right-10 w-20 h-20 border border-gray-300/30 rounded-lg rotate-12"></div>
        <div className="hidden lg:block absolute bottom-20 left-10 w-16 h-16 bg-[#3975FF]/10 rounded-full blur-sm"></div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          
          {/* Título con el mismo estilo que el Hero */}
          <div className="mb-10">
            <h2 className="font-montserrat text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-8 leading-tight max-w-4xl mx-auto">
              Mientras lees esto, estás perdiendo <span className="text-orange-400 font-extrabold">3 horas</span> de tu día
            </h2>
            <p className="font-montserrat text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed max-w-4xl mx-auto">
              Los datos no mienten: las tareas repetitivas están limitando tu crecimiento.<br />
              <span className="font-semibold">Es tiempo de automatizar y recuperar tu tiempo.</span>
            </p>
          </div>

          {/* Estadísticas con el mismo espaciado generoso del Hero */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            
            <div className="text-center p-6">
              <div className="text-4xl sm:text-5xl font-bold text-[#3975FF] mb-4">3h</div>
              <h3 className="font-montserrat text-lg font-semibold text-gray-800 mb-3">
                diarias perdidas
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-3">
                en copiar, pegar y gestionar leads manualmente
              </p>
              <span className="text-xs text-gray-400">Asana, 2022</span>
            </div>

            <div className="text-center p-6">
              <div className="text-4xl sm:text-5xl font-bold text-orange-400 mb-4">88%</div>
              <h3 className="font-montserrat text-lg font-semibold text-gray-800 mb-3">
                de errores evitables
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-3">
                por gestión manual que la automatización elimina
              </p>
              <span className="text-xs text-gray-400">MarketWatch</span>
            </div>

            <div className="text-center p-6">
              <div className="text-4xl sm:text-5xl font-bold text-[#3975FF] mb-4">+10%</div>
              <h3 className="font-montserrat text-lg font-semibold text-gray-800 mb-3">
                más clientes
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-3">
                al automatizar el seguimiento de leads
              </p>
              <span className="text-xs text-gray-400">HubSpot/Gartner</span>
            </div>
          </div>

          {/* CTA con el mismo gradiente y estilo que el Hero */}
          <div className="bg-gradient-to-r from-[#3975FF] via-[#4B2E83] to-cyan-400 text-white p-10 rounded-2xl shadow-2xl mb-16">
            <h3 className="font-montserrat text-2xl sm:text-3xl md:text-4xl font-bold mb-6 leading-tight">
              Automatiza tu landing, <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-white">recupera tu tiempo</span>
            </h3>
            <p className="font-montserrat text-base sm:text-lg md:text-xl leading-relaxed text-white/90 mb-8 max-w-3xl mx-auto">
              Una solución que trabaja 24/7 mientras tú te enfocas en enseñar.<br />
              <span className="font-semibold">Ahorra tiempo, reduce errores, proyecta profesionalismo.</span>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              {/* ✅ AQUÍ está el onClick que navegará a paquetes */}
              <button 
                onClick={() => scrollToSection('paquetes')}
                className="font-montserrat w-full sm:w-auto bg-white text-indigo-600 hover:bg-gray-50 px-8 py-4 text-lg font-semibold rounded-xl shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                Quiero mi landing automatizada
              </button>
            </div>
          </div>

          {/* Datos adicionales con el mismo estilo discreto */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-center">
            <div>
              <div className="text-3xl font-bold text-gray-600 mb-2">71%</div>
              <p className="text-gray-600 text-sm">de leads nunca reciben seguimiento</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-600 mb-2">78%</div>
              <p className="text-gray-600 text-sm">elige a quien responde primero</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default PainPoint;





