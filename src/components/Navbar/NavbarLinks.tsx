import React from "react";
import { NavbarLinksHome } from "./NavbarLinksHome";

export function NavbarLinks() {
  return (
    <div className="flex items-center">
      {/* Logo + Texto "Steph" */}
      <div className="flex items-center mr-8 cursor-pointer hover:opacity-90 transition-opacity" 
           onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
        <img 
          src="/logo.png"
          alt="Steph" 
          className="h-20 w-auto object-contain"
        />
        <span className="font-montserrat text-2xl font-bold text-gray-800 ml-3">
          Steph
        </span>
      </div>
      
      {/* Navigation Links con colores coherentes */}
      <ul className="hidden md:flex cursor-pointer space-x-8">
        <li>
          <NavbarLinksHome />
        </li>
        <li>
          <a href="#solucion" className="font-montserrat hover:text-blue-500 transition-colors">
            Solución
          </a>
        </li>
        <li>
          <a href="#beneficios" className="font-montserrat hover:text-blue-500 transition-colors">
            Beneficios
          </a>
        </li>
        <li>
          <a href="#proceso" className="font-montserrat hover:text-blue-500 transition-colors">
            Proceso
          </a>
        </li>
        <li>
          <a href="#testimonios" className="font-montserrat hover:text-blue-500 transition-colors">
            Testimonios
          </a>
        </li>
      </ul>
    </div>
  );
}


