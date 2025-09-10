import React from 'react';

const testimonials = [
  {
    id: 1,
    name: "Andrés Patarroyo",
    role: "Tarotista & Personal Coach",
    company: "Dre Tarot",
    location: "Colombia",
    quote: "Mi landing automatizada me conecta con clientes ideales las 24 horas. Antes perdía oportunidades por no responder rápido, ahora mi negocio fluye mientras me enfoco en mis sesiones de coaching.",
    conversionIncrease: "+78%",
    verified: true,
    avatar: "AP"
  },
  {
    id: 2, 
    name: "Silvia Rivera",
    role: "Filósofa & Escritora",
    company: "Sureña Editorial",
    location: "Colombia",
    quote: "Como directora de editorial independiente, necesitaba profesionalizar mi presencia digital. Mi landing automatizada gestiona inscripciones a talleres y me permite enfocarme en crear contenido de calidad.",
    conversionIncrease: "+65%",
    verified: true,
    avatar: "SR"
  }
];

export default function Pricing() {
  return (
    <section className="w-full py-12 bg-gray-50 relative overflow-hidden">
      {/* Elementos decorativos sutiles */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="hidden md:block absolute top-8 left-8 w-16 h-16 border border-[#3975FF]/20 rounded-lg rotate-45"></div>
        <div className="hidden lg:block absolute bottom-12 right-8 w-14 h-14 bg-orange-400/10 rounded-full blur-sm"></div>
      </div>

      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <div className="relative z-10">
          
          {/* Título más compacto */}
          <div className="text-center mb-10">
            <h2 className="font-montserrat text-3xl md:text-4xl font-bold text-gray-800 mb-4 leading-tight">
              Casos de <span className="text-orange-400 font-extrabold">Éxito Reales</span>
            </h2>
            <p className="font-montserrat text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
              Emprendedores colombianos que ya automatizaron sus ventas
            </p>
          </div>

          {/* Testimonials Cards */}
          <div className="grid lg:grid-cols-2 gap-6 mb-10">
            {testimonials.map((testimonial) => (
              <div 
                key={testimonial.id} 
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 relative border border-gray-100"
              >
                {/* Badge verificado */}
                <div className="absolute top-4 right-4">
                  <div className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                    Verificado
                  </div>
                </div>

                {/* Quote */}
                <blockquote className="text-gray-800 mb-6 text-base leading-relaxed pr-16">
                  "{testimonial.quote}"
                </blockquote>

                {/* Stats compactas - solo conversión */}
                <div className="flex justify-center mb-6 p-4 bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <div className="text-lg font-bold text-orange-400 mb-1">
                      {testimonial.conversionIncrease}
                    </div>
                    <div className="text-xs text-gray-600">
                      Más conversiones
                    </div>
                  </div>
                </div>

                {/* Author Info */}
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#3975FF] to-[#4B2E83] rounded-full flex items-center justify-center text-white font-bold text-sm mr-3">
                    {testimonial.avatar}
                  </div>
                  
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">
                      {testimonial.name}
                    </div>
                    <div className="text-[#3975FF] font-medium text-sm">
                      {testimonial.role}
                    </div>
                    <div className="text-gray-600 text-xs">
                      {testimonial.company} • {testimonial.location}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Stats section reducida */}
          <div className="grid grid-cols-3 gap-6 mb-8">
            <div className="text-center p-4">
              <div className="text-2xl font-bold text-[#3975FF] mb-2">24/7</div>
              <h3 className="font-montserrat text-sm font-semibold text-gray-800 mb-1">
                trabajo automático
              </h3>
              <span className="text-xs text-gray-400">mientras duermes</span>
            </div>

            <div className="text-center p-4">
              <div className="text-2xl font-bold text-orange-400 mb-2">71%</div>
              <h3 className="font-montserrat text-sm font-semibold text-gray-800 mb-1">
                más conversiones
              </h3>
              <span className="text-xs text-gray-400">aumento promedio</span>
            </div>

            <div className="text-center p-4">
              <div className="text-2xl font-bold text-[#3975FF] mb-2">48h</div>
              <h3 className="font-montserrat text-sm font-semibold text-gray-800 mb-1">
                tiempo entrega
              </h3>
              <span className="text-xs text-gray-400">máximo</span>
            </div>
          </div>

          {/* CTA más compacto */}
          <div className="bg-gradient-to-r from-[#3975FF] via-[#4B2E83] to-cyan-400 text-white p-6 rounded-xl shadow-lg">
            <h3 className="font-montserrat text-xl md:text-2xl font-bold mb-3 leading-tight text-center">
              ¿Listo para <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-white">resultados como estos?</span>
            </h3>
            <p className="font-montserrat text-base text-white/90 mb-6 max-w-2xl mx-auto text-center">
              Únete a emprendedores que ya automatizaron sus ventas.
            </p>
            
            <div className="text-center">
              <button className="font-montserrat bg-white text-indigo-600 hover:bg-gray-50 px-6 py-3 text-base font-semibold rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105">
                Quiero resultados como estos
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}




