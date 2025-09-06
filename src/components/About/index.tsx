import React from "react";

/* About component transformado en Pain → Solution */
function About() {
  return (
    <div id="about" className="w-full py-20 bg-gray-50">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Dolor principal */}
          <div className="space-y-8 mb-12">
            <h2 className="text-4xl md:text-6xl font-bold text-gray-800">
              ¿Tu página actual no refleja tu negocio?
            </h2>
            
            <div className="text-xl md:text-2xl text-gray-600 space-y-6">
              <p className="font-semibold">
                ¿Cansado de perder tiempo o complicarte con la tecnología?
              </p>
            </div>
          </div>
          
          {/* Solución destacada */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-10 rounded-2xl shadow-2xl">
            <p className="text-2xl md:text-3xl font-bold leading-relaxed">
              Te entrego una landing lista, conectada y diseñada para inspirar confianza.
            </p>
          </div>

          {/* Elementos de refuerzo */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center p-6">
              <div className="text-4xl font-bold text-indigo-600 mb-2">72h</div>
              <p className="text-gray-600 font-medium">Tiempo de entrega</p>
            </div>
            
            <div className="text-center p-6">
              <div className="text-4xl font-bold text-indigo-600 mb-2">0</div>
              <p className="text-gray-600 font-medium">Dolores técnicos</p>
            </div>
            
            <div className="text-center p-6">
              <div className="text-4xl font-bold text-indigo-600 mb-2">100%</div>
              <p className="text-gray-600 font-medium">Profesional</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default About;
