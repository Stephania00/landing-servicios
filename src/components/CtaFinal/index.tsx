import React, { useState } from 'react';

// 📋 Interfaces corregidas para mejor mantenimiento
interface FormData {
  name: string;
  email: string;
  message: string;
  privacy: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
  privacy?: string;
}

export default function CtaFinal() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: '',
    privacy: false
  });

  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errors, setErrors] = useState<FormErrors>({});

  // ✅ Validación de email robusta
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const commonDomains = ['gmail.com', 'hotmail.com', 'yahoo.com', 'outlook.com', 'icloud.com'];
    const domain = email.split('@')[1];
    return emailRegex.test(email) && email.length >= 5 && (commonDomains.includes(domain) || domain?.includes('.'));
  };

  // ✅ Validación de contenido de calidad (sin variable no usada)
  const validateMessage = (message: string): boolean => {
    const words = message.trim().split(/\s+/);
    const hasValidLength = message.length >= 20 && message.length <= 500;
    const hasMinWords = words.length >= 5;
    const isNotSpam = !message.toLowerCase().includes('test') || message.toLowerCase().includes('negocio') || message.toLowerCase().includes('automatizar');
    
    return hasValidLength && hasMinWords && isNotSpam;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const target = e.target as HTMLInputElement;
    const { name, value, type, checked } = target;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Limpiar errores en tiempo real
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    
    // ✅ Validación completa con tipos correctos
    const newErrors: FormErrors = {};
    
    if (!formData.name.trim() || formData.name.length < 2) {
      newErrors.name = 'Nombre requerido (mínimo 2 caracteres)';
    }
    
    if (!validateEmail(formData.email)) {
      newErrors.email = 'Email inválido o dominio no reconocido';
    }
    
    if (!validateMessage(formData.message)) {
      newErrors.message = 'Consulta muy corta o genérica. Describe tu situación específica (mín. 20 caracteres)';
    }
    
    if (!formData.privacy) {
      newErrors.privacy = 'Debes aceptar la política de privacidad';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    
    try {
      // ✅ Envío directo a Netlify Forms (sin variable no usada)
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          'form-name': 'contact-form',
          name: formData.name,
          email: formData.email,
          message: `📧 NUEVA CONSULTA AUTOMATIZACIÓN

👤 Cliente: ${formData.name}
📧 Email: ${formData.email}
📅 Fecha: ${new Date().toLocaleString('es-CO')}

💬 Consulta:
${formData.message}

---
Enviado desde: Landing Automatización`
        }).toString()
      });

      setIsSubmitted(true);
    } catch (error) {
      console.error('Error enviando formulario:', error);
      alert('Error enviando consulta. Inténtalo de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = formData.name && validateEmail(formData.email) && validateMessage(formData.message) && formData.privacy;

  // ✅ Estado de éxito compacto
  if (isSubmitted) {
    return (
      <section id="cta-final" className="w-full py-16 bg-gradient-to-r from-green-50 to-blue-50">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <h2 className="font-montserrat text-2xl font-bold text-gray-800 mb-3">
            ¡Consulta enviada, {formData.name}!
          </h2>
          <p className="text-gray-600 mb-6">
            Te responderemos en <strong>24 horas</strong> a {formData.email}
          </p>
          <button
            onClick={() => {
              setIsSubmitted(false);
              setFormData({ name: '', email: '', message: '', privacy: false });
            }}
            className="text-[#3975FF] hover:text-[#4B2E83] font-semibold transition-colors"
          >
            ← Enviar otra consulta
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="cta-final" className="w-full py-16 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        
        {/* Header compacto */}
        <div className="text-center mb-12">
          <h2 className="font-montserrat text-3xl font-bold text-gray-800 mb-4">
            ¿Dudas sobre <span className="text-[#3975FF]">automatización?</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Consulta gratuita personalizada con respuesta en 24 horas,
          </p>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Sin compromiso de compra.
          </p>
        </div>

        {/* Formulario compacto */}
        <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl p-8 shadow-sm">
          <form 
            onSubmit={handleSubmit} 
            className="space-y-6"
            name="contact-form"
            data-netlify="true"
          >
            <input type="hidden" name="form-name" value="contact-form" />
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                  Tu nombre *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 border-2 rounded-lg outline-none transition-all duration-200 ${
                    errors.name ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-[#3975FF]'
                  }`}
                  placeholder="María González"
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                  Tu email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 border-2 rounded-lg outline-none transition-all duration-200 ${
                    errors.email ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-[#3975FF]'
                  }`}
                  placeholder="maria@gmail.com"
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                Tu consulta específica *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={3}
                className={`w-full px-4 py-3 border-2 rounded-lg outline-none transition-all duration-200 resize-none ${
                  errors.message ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-[#3975FF]'
                }`}
                placeholder="Ej: Tengo un negocio de coaching y quiero automatizar el seguimiento de leads de Instagram..."
              />
              {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
            </div>

            <div className="flex items-start space-x-3">
              <input
                type="checkbox"
                id="privacy"
                name="privacy"
                checked={formData.privacy}
                onChange={handleChange}
                required
                className="mt-1 h-4 w-4 text-[#3975FF] focus:ring-[#3975FF] border-gray-300 rounded"
              />
              <label htmlFor="privacy" className="text-sm text-gray-600">
                Acepto recibir respuesta por email *
              </label>
            </div>
            {errors.privacy && <p className="text-red-500 text-xs">{errors.privacy}</p>}

            <button
              type="submit"
              disabled={!isFormValid || isSubmitting}
              className={`w-full font-montserrat font-semibold py-4 px-6 rounded-lg transition-all duration-300 ${
                isFormValid && !isSubmitting
                  ? 'bg-[#3975FF] hover:bg-[#4B2E83] text-white transform hover:scale-[1.02] shadow-lg'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {isSubmitting ? 'Enviando...' : 'Enviar consulta gratuita'}
            </button>

            <p className="text-xs text-gray-500 text-center">
               Respuesta personalizada en 24h → stephaniadev@gmail.com
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}







