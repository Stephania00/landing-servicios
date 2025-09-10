import React, { useState } from 'react';

export default function CtaFinal() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    privacy: false
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message && formData.privacy) {
      setIsSubmitted(true);
    }
  };

  if (isSubmitted) {
    return (
      <section className="w-full py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-montserrat text-4xl font-bold text-gray-800 mb-6">
            Perfecto, {formData.name}
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Te contactaremos en las próximas 24 horas para responder tu consulta.
          </p>
          <div className="bg-green-50 border-l-4 border-green-400 p-6 max-w-lg mx-auto">
            <p className="text-green-800 font-medium">
              Consulta recibida correctamente
            </p>
            <p className="text-green-700 text-sm mt-1">
              Confirmación enviada a {formData.email}
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Header centrado y elegante */}
        <div className="text-center mb-10">
          <h2 className="font-montserrat text-3xl md:text-4xl font-bold text-gray-800 mb-4 leading-tight">
            ¿Tienes dudas sobre 
            <span className="block text-[#3975FF]">automatización?</span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Escríbenos tu consulta específica y te respondemos con una solución personalizada
          </p>
        </div>

        {/* Layout de dos columnas elegante */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* Columna izquierda - Información */}
          <div>
            <h3 className="font-montserrat text-2xl font-bold text-gray-800 mb-6">
              Cómo funciona nuestra consultoría
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-[#3975FF] rounded-full mt-3 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Análisis de tu consulta</h4>
                  <p className="text-gray-600">Revisamos tu situación específica y identificamos la mejor solución</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-[#3975FF] rounded-full mt-3 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Respuesta personalizada</h4>
                  <p className="text-gray-600">Te enviamos por email una respuesta detallada con recomendaciones</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-[#3975FF] rounded-full mt-3 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Sin compromiso</h4>
                  <p className="text-gray-600">Respuesta gratuita sin obligación de contratar nuestros servicios</p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-gray-50 rounded-lg">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-[#3975FF]">24h</div>
                  <div className="text-sm text-gray-600">Respuesta</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#3975FF]">100%</div>
                  <div className="text-sm text-gray-600">Personalizada</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#3975FF]">Gratis</div>
                  <div className="text-sm text-gray-600">Sin costo</div>
                </div>
              </div>
            </div>
          </div>

          {/* Columna derecha - Formulario */}
          <div className="bg-white border border-gray-200 rounded-lg p-8 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-3">
                  Tu nombre
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3975FF] focus:border-transparent outline-none transition-colors duration-200"
                  placeholder="María Fernanda"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-3">
                  Tu email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3975FF] focus:border-transparent outline-none transition-colors duration-200"
                  placeholder="tu@email.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-3">
                  Tu consulta
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3975FF] focus:border-transparent outline-none transition-colors duration-200 resize-none"
                  placeholder="Ejemplo: Tengo un negocio de coaching y necesito automatizar el seguimiento de leads..."
                />
              </div>

              <div className="flex items-start space-x-3 pt-2">
                <input
                  type="checkbox"
                  id="privacy"
                  name="privacy"
                  checked={formData.privacy}
                  onChange={handleChange}
                  required
                  className="mt-1 h-4 w-4 text-[#3975FF] focus:ring-[#3975FF] border-gray-300 rounded"
                />
                <label htmlFor="privacy" className="text-sm text-gray-600 leading-relaxed">
                  Acepto la política de privacidad y el tratamiento de mis datos para responder a mi consulta
                </label>
              </div>

              <button
                type="submit"
                disabled={!formData.name || !formData.email || !formData.message || !formData.privacy}
                className="w-full bg-[#3975FF] hover:bg-[#4B2E83] disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded-lg transition-colors duration-300"
              >
                Enviar mi consulta
              </button>

              <p className="text-xs text-gray-500 text-center pt-2">
                Respuesta personalizada en 24 horas
              </p>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}




