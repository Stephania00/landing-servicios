import React, { useState } from 'react';

// Tipos para mejor legibilidad y mantenimiento
interface SocialMedia {
  instagram?: string;
}

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  location: string;
  quote: string;
  conversionIncrease: string;
  verified: boolean;
  avatar: string;
  photo: string;
  socialMedia: SocialMedia;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Andrés Patarroyo",
    role: "Tarotista & Personal Coach",
    company: "Dre Tarot",
    location: "Colombia",
    quote: "Mi landing automatizada me conecta con clientes ideales las 24 horas. Antes perdía oportunidades por no responder rápido, ahora mi negocio fluye mientras me enfoco en mis sesiones de coaching.",
    conversionIncrease: "+78%",
    verified: true,
    avatar: "AP",
    photo: "/persona1.jpg",
    socialMedia: {
      instagram: "https://www.instagram.com/dretarot.parareverdeser/"
    }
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
    avatar: "SR",
    photo: "/persona2.jpg",
    socialMedia: {
      instagram: "https://www.instagram.com/silvia98_rivera/"
    }
  }
];

export default function Testimonials() {
  // Estado tipado correctamente - Record<number, boolean>
  const [fallbackAvatar, setFallbackAvatar] = useState<Record<number, boolean>>({});

  const handleImgError = (id: number): void => {
    setFallbackAvatar((prev) => ({ ...prev, [id]: true }));
  };

  // ✅ Función de scroll para navegar a los paquetes
  const scrollToSection = (sectionId: string): void => {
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
    <section id="testimonios" className="w-full py-12 bg-gray-50 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="hidden md:block absolute top-8 left-8 w-16 h-16 border border-[#3975FF]/20 rounded-lg rotate-45"></div>
        <div className="hidden lg:block absolute bottom-12 right-8 w-14 h-14 bg-orange-400/10 rounded-full blur-sm"></div>
      </div>

      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <div className="relative z-10">
          
          <div className="text-center mb-10">
            <h2 className="font-montserrat text-3xl md:text-4xl font-bold text-gray-800 mb-4 leading-tight">
              Casos de <span className="text-orange-400 font-extrabold">Éxito Reales</span>
            </h2>
            <p className="font-montserrat text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
              Emprendedores colombianos que ya automatizaron sus ventas
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mb-10">
            {testimonials.map((testimonial) => (
              <div 
                key={testimonial.id} 
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 relative border border-gray-100"
              >
                <div className="absolute top-4 right-4">
                  <div className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                    Verificado
                  </div>
                </div>

                <blockquote className="text-gray-800 mb-6 text-base leading-relaxed pr-16">
                  "{testimonial.quote}"
                </blockquote>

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

                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    {!fallbackAvatar[testimonial.id] ? (
                      <img
                        src={testimonial.photo}
                        alt={testimonial.name}
                        className="w-10 h-10 rounded-full object-cover border-2 border-gray-200 mr-3"
                        onError={() => handleImgError(testimonial.id)}
                      />
                    ) : (
                      <div className="w-10 h-10 bg-gradient-to-br from-[#3975FF] to-[#4B2E83] rounded-full flex items-center justify-center text-white font-bold text-sm mr-3">
                        {testimonial.avatar}
                      </div>
                    )}
                    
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

                  <div className="flex space-x-2">
                    {testimonial.socialMedia.instagram && (
                      <a
                        href={testimonial.socialMedia.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-pink-500 transition-colors duration-200"
                        aria-label={`Instagram de ${testimonial.name}`}
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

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

          <div className="bg-gradient-to-r from-[#3975FF] via-[#4B2E83] to-cyan-400 text-white p-6 rounded-xl shadow-lg">
            <h3 className="font-montserrat text-xl md:text-2xl font-bold mb-3 leading-tight text-center">
              ¿Listo para <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-white">resultados como estos?</span>
            </h3>
            <p className="font-montserrat text-base text-white/90 mb-6 max-w-2xl mx-auto text-center">
              Únete a emprendedores que ya automatizaron sus ventas.
            </p>
            
            <div className="text-center">
              {/* ✅ BOTÓN CON SCROLL A PAQUETES */}
              <button 
                onClick={() => scrollToSection('paquetes')}
                className="font-montserrat bg-white text-indigo-600 hover:bg-gray-50 px-6 py-3 text-base font-semibold rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                Quiero resultados como estos
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}






