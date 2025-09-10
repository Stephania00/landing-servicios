import { Menu, X } from "heroicons-react";
import { useState } from "react";
import React from "react";
import { NavHandlers } from "./NavHandlers";

function Navbar() {
  const [nav, setNav] = useState(false);

  const handleClick = () => setNav(!nav);
  const handleClose = () => setNav(false);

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

  const hamburgerMenu = !nav ? (
    <Menu onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined} />
  ) : (
    <X onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined} />
  );
  const hamburger = <div className="w-5">{hamburgerMenu}</div>;

  return (
    <div className="w-screen h-20 z-50 bg-white/95 backdrop-blur-sm fixed drop-shadow-lg border-b border-gray-100">
      <div className="px-6 flex items-center w-full h-full relative">
        
        {/* Logo + Texto "Steph" - Izquierda fija */}
        <div 
          className="flex items-center cursor-pointer hover:opacity-90 transition-opacity" 
          onClick={() => scrollToSection('hero')}
        >
          <img 
            src="/logo.png"
            alt="Steph" 
            className="h-20 w-auto object-contain"
          />
          <span className="font-montserrat text-2xl font-bold text-gray-800 ml-3">
            Steph
          </span>
        </div>
        
        {/* Navigation Links - Centro absoluto */}
        <div className="absolute left-1/2 transform -translate-x-1/2">
          <ul className="hidden md:flex cursor-pointer space-x-8">
            <li>
              <button 
                onClick={() => scrollToSection('hero')}
                className="font-montserrat hover:text-[#3975FF] transition-colors"
              >
                Inicio
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('solucion')}
                className="font-montserrat hover:text-[#3975FF] transition-colors"
              >
                Solución
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('paquetes')}
                className="font-montserrat hover:text-[#3975FF] transition-colors"
              >
                Paquetes
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('testimonios')}
                className="font-montserrat hover:text-[#3975FF] transition-colors"
              >
                Testimonios
              </button>
            </li>
          </ul>
        </div>
        
        {/* CTA Button - Derecha fija */}
        <div className="hidden md:block ml-auto">
          <button 
            onClick={() => scrollToSection('paquetes')}
            className="relative bg-gradient-to-r from-[#3975FF] via-[#4B2E83] to-cyan-400 text-white px-8 py-3.5 rounded-xl font-bold tracking-wide shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 overflow-hidden group"
          >
            <span className="relative z-10 flex items-center">
              Empezar ahora
              <svg className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-[#4B2E83] to-[#3975FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
        
        {/* Mobile Menu Button */}
        <div className="md:hidden ml-auto mr-4" onClick={handleClick}>
          {hamburger}
        </div>
      </div>
      <NavHandlers nav={nav} handleClose={handleClose} />
    </div>
  );
}

export default Navbar;
