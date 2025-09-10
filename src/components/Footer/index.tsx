import React from "react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-slate-900 text-white">
      <div className="max-w-[1280px] mx-auto px-6 py-12">
        
        {/* Footer compacto */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          
          {/* Empresa */}
          <div>
            <h3 className="font-montserrat text-lg font-bold text-white mb-3">
              Cloud Landing Services
            </h3>
            <p className="text-gray-300 text-sm mb-3 leading-relaxed">
              Landing pages automatizadas que convierten visitantes en clientes.
            </p>
            <p className="text-gray-300 text-sm">
              <a href="mailto:stephaniadev@gmail.com" className="hover:text-[#3975FF] transition-colors">
                stephaniadev@gmail.com
              </a>
            </p>
          </div>

          {/* Servicios */}
          <div>
            <h4 className="font-montserrat text-lg font-bold text-white mb-3">
              Servicios
            </h4>
            <ul className="space-y-1 text-sm text-gray-300">
              <li><a href="#support" className="hover:text-[#3975FF] transition-colors">Landing Pages</a></li>
              <li><a href="#support" className="hover:text-[#3975FF] transition-colors">Automatización</a></li>
              <li><a href="#support" className="hover:text-[#3975FF] transition-colors">Chatbots IA</a></li>
              <li><a href="#support" className="hover:text-[#3975FF] transition-colors">Analytics</a></li>
            </ul>
          </div>

          {/* Legal + Redes */}
          <div>
            <h4 className="font-montserrat text-lg font-bold text-white mb-3">
              Legal
            </h4>
            <ul className="space-y-1 text-sm text-gray-300 mb-4">
              <li><a href="/politica-privacidad" className="hover:text-[#3975FF] transition-colors">Política de Privacidad</a></li>
              <li><a href="/terminos-condiciones" className="hover:text-[#3975FF] transition-colors">Términos y Condiciones</a></li>
            </ul>
            
            <div className="flex space-x-4 text-sm">
              <a href="https://github.com/Stephania00" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors">
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/stephy-programmer/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-blue-400 transition-colors">
                LinkedIn
              </a>
              <a href="https://www.instagram.com/stephania.techne/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-pink-400 transition-colors">
                Instagram
              </a>
            </div>
          </div>
        </div>

        {/* Copyright compacto */}
        <div className="border-t border-gray-700 pt-4 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400">
          <p>© {currentYear} Stephania. Todos los derechos reservados.</p>
          <p className="mt-1 md:mt-0">
            Desarrollado por{" "}
            <a href="https://github.com/Stephania00" target="_blank" rel="noopener noreferrer" className="text-[#3975FF] hover:text-cyan-400 transition-colors">
              Stephania
            </a>
          </p>
        </div>

      </div>
    </footer>
  );
}




