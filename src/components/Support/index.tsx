import React, { useState } from "react";
import { SupportText } from "./SupportText";
import { CheckMark } from "./CheckMark";

export default function Support() {
  const [currency, setCurrency] = useState<'USD' | 'COP'>('USD');
  
  const prices = {
    USD: { starter: '$299', smart: '$449', pro: '$799' },
    COP: { starter: '1.1M Aprox', smart: '1.7M Aprox', pro: '3.1M Aprox' }
  };

  return (
    <section id="paquetes" className="bg-gradient-to-br from-[#3975FF] via-[#4B2E83] to-cyan-400 relative overflow-hidden py-16">
      {/* Elementos decorativos más sutiles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="hidden md:block absolute top-10 left-10 w-20 h-20 border border-white/20 rounded-lg rotate-45 animate-pulse"></div>
        <div className="hidden sm:block absolute bottom-10 right-10 w-16 h-16 border border-white/30 rounded-full animate-bounce"></div>
        <div className="hidden lg:block absolute top-1/3 left-1/4 w-8 h-8 bg-white/10 rounded-full blur-sm"></div>
      </div>
      
      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        
        <SupportText />
        
        {/* Toggle de moneda */}
        <div className="flex justify-center mb-8">
          <div className="bg-white/90 backdrop-blur-sm rounded-lg p-1 shadow-lg">
            <button
              onClick={() => setCurrency('USD')}
              className={`px-4 py-2 rounded-md text-sm font-semibold transition-all duration-300 ${
                currency === 'USD'
                  ? 'bg-[#3975FF] text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              USD
            </button>
            <button
              onClick={() => setCurrency('COP')}
              className={`px-4 py-2 rounded-md text-sm font-semibold transition-all duration-300 ${
                currency === 'COP'
                  ? 'bg-[#3975FF] text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              COP
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Landing Starter - CAMBIO 1: Hover mejorado */}
          <div className="bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-2xl hover:bg-white transition-all duration-300 transform hover:scale-105 border border-white/20">
            
            <div className="text-center mb-6">
              <h3 className="font-montserrat text-xl font-bold text-gray-800 mb-2">Landing Starter</h3>
              <p className="text-gray-600 text-xs mb-3">Landing profesional que convierte</p>
              <div className="text-3xl font-bold mb-1">
                <span className="text-sm text-gray-500">{currency}</span>{" "}
                {/* CAMBIO 2: Precio en negro */}
                <span className="text-gray-800">
                  {currency === 'USD' ? prices.USD.starter : prices.COP.starter}
                </span>
              </div>
            </div>
            
            <div className="space-y-2 mb-6">
              <CheckMark text="React + TypeScript responsive" />
              <CheckMark text="Formulario optimizado (Netlify Forms)" />
              <CheckMark text="Respuesta automática por email" />
              <CheckMark text="WhatsApp link inteligente" />
              <CheckMark text="Google Analytics configurado" />
              <CheckMark text="Deploy Vercel + dominio" />
              <CheckMark text="Performance 90+ garantizada" />
              <CheckMark text="2 revisiones incluidas" />
            </div>
            
            <button className="w-full font-montserrat bg-[#3975FF] hover:bg-[#4B2E83] text-white py-3 rounded-lg font-semibold transition-all duration-300">
              Solicitar Starter
            </button>
            
            <div className="flex items-center justify-center mt-3 text-xs text-gray-500">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              Entrega: 2-3 días
            </div>
          </div>

          {/* Landing Smart - MÁS POPULAR */}
          <div className="bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-xl border-2 border-orange-400/50 relative transform lg:scale-105 hover:scale-110 transition-all duration-300">
            
            {/* Badge Popular */}
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <span className="bg-orange-400 text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg">
                Más Popular
              </span>
            </div>
            
            <div className="text-center mb-6 mt-1">
              <h3 className="font-montserrat text-xl font-bold text-gray-800 mb-2">Landing Smart</h3>
              <p className="text-gray-600 text-xs mb-3">Automatización inteligente básica</p>
              <div className="text-3xl font-bold mb-1">
                <span className="text-sm text-gray-500">{currency}</span>{" "}
                {/* CAMBIO 2: Precio en negro */}
                <span className="text-gray-800">
                  {currency === 'USD' ? prices.USD.smart : prices.COP.smart}
                </span>
              </div>
            </div>
            
            <div className="space-y-2 mb-6">
              <div className="flex items-start py-1 bg-gradient-to-r from-[#3975FF]/10 to-cyan-400/10 rounded-lg px-3">
                <span className="text-[#3975FF] mr-3 font-bold">✓</span>
                <span className="text-gray-800 text-xs font-semibold">Todo lo del paquete Starter</span>
              </div>
              <CheckMark text="Automatización Zapier (5 Zaps)" />
              <CheckMark text="Integración Mailchimp completa" />
              <CheckMark text="Leads automáticos a Sheets" />
              <CheckMark text="Respuestas personalizadas" />
              <CheckMark text="WhatsApp Business API" />
              <CheckMark text="4 revisiones incluidas" />
            </div>
            
            <button className="w-full font-montserrat bg-orange-400 hover:bg-orange-500 text-white py-3 rounded-lg font-bold transition-all duration-300">
              Solicitar Smart
            </button>
            
            <div className="flex items-center justify-center mt-3 text-xs text-orange-600 font-semibold">
              <span className="w-2 h-2 bg-orange-400 rounded-full mr-2 animate-pulse"></span>
              Entrega: 3-4 días • Soporte 1 mes
            </div>
          </div>

          {/* Landing Pro Max */}
          <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/30 opacity-90">
            
            <div className="text-center mb-6">
              <h3 className="font-montserrat text-xl font-bold text-gray-800 mb-2">Landing Pro Max</h3>
              <p className="text-gray-600 text-xs mb-3">Automatización propia + IA</p>
              <div className="text-3xl font-bold mb-1">
                <span className="text-sm text-gray-500">{currency}</span>{" "}
                {/* CAMBIO 2: Precio en negro */}
                <span className="text-gray-800">
                  {currency === 'USD' ? prices.USD.pro : prices.COP.pro}
                </span>
              </div>
              
              <div className="inline-flex items-center bg-cyan-100 border border-cyan-300 text-cyan-600 px-3 py-1 rounded-full text-xs font-bold mt-2">
                <span className="w-2 h-2 bg-cyan-400 rounded-full mr-2 animate-pulse"></span>
                Octubre 2025
              </div>
            </div>
            
            <div className="space-y-2 mb-6">
              <div className="flex items-start py-1 bg-cyan-50 rounded-lg px-3">
                <span className="text-cyan-500 mr-3 font-bold">✓</span>
                <span className="text-gray-800 text-xs font-semibold">Todo lo del paquete Smart</span>
              </div>
              <CheckMark text="Sistema n8n + Python propio" />
              <CheckMark text="IA clasificación leads (HOT/WARM/COLD)" />
              <CheckMark text="Chatbot inteligente OpenAI" />
              <CheckMark text="Dashboard personalizado" />
              <CheckMark text="Sin dependencias externas" />
              <CheckMark text="A/B testing automático" />
              <CheckMark text="Consultoría IA (6 meses)" />
              <CheckMark text="Revisiones ilimitadas (6m)" />
            </div>
            
            <button 
              className="w-full font-montserrat bg-gray-300 text-gray-600 py-3 rounded-lg font-semibold cursor-not-allowed"
              disabled
            >
              Próximamente
            </button>
            
            <div className="flex items-center justify-center mt-3 text-xs text-gray-500">
              <span className="w-2 h-2 bg-gray-400 rounded-full mr-2"></span>
              Entrega: 5-7 días • Soporte 6m
            </div>
          </div>
        </div>

        {/* CTA Section Compacta - CAMBIO 3: Botones coherentes con Hero */}
        <div className="text-center mt-16">
          <div className="bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-xl max-w-3xl mx-auto border border-white/20">
            
            <h4 className="font-montserrat text-2xl font-bold text-gray-800 mb-3">
              ¿No estás seguro cuál elegir?
            </h4>
            <p className="font-montserrat text-gray-600 mb-6 leading-relaxed">
              Agenda una consulta gratuita para encontrar la solución perfecta.
              <span className="block mt-1 font-semibold">Sin compromiso, solo claridad.</span>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              {/* CAMBIO 3: Botones coherentes con Hero (blanco) */}
              <button className="font-montserrat w-full sm:w-auto bg-white text-[#3975FF] border-2 border-white px-6 py-3 rounded-xl font-semibold shadow-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
                Agenda consulta gratuita
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}







