import React from "react";
import { Link } from "react-scroll";

export function NavHandlers({
  nav,
  handleClose,
}: {
  nav: boolean;
  handleClose: () => void;
}) {
  return (
    <ul className={!nav ? "hidden" : "absolute bg-white w-full px-8 shadow-lg"}>
      <li className="border-b-2 border-gray-200 w-full">
        <Link
          onClick={handleClose}
          to="hero"
          smooth
          duration={500}
          className="block py-4 hover:text-blue-500 transition-colors font-montserrat"
        >
          Inicio
        </Link>
      </li>
      <li className="border-b-2 border-gray-200 w-full">
        <Link
          onClick={handleClose}
          to="solucion"
          smooth
          offset={-80}
          duration={500}
          className="block py-4 hover:text-blue-500 transition-colors font-montserrat"
        >
          Solución
        </Link>
      </li>
      <li className="border-b-2 border-gray-200 w-full">
        <Link
          onClick={handleClose}
          to="beneficios"
          smooth
          offset={-80}
          duration={500}
          className="block py-4 hover:text-blue-500 transition-colors font-montserrat"
        >
          Beneficios
        </Link>
      </li>
      <li className="border-b-2 border-gray-200 w-full">
        <Link
          onClick={handleClose}
          to="proceso"
          smooth
          offset={-80}
          duration={500}
          className="block py-4 hover:text-blue-500 transition-colors font-montserrat"
        >
          Proceso
        </Link>
      </li>
      <li className="border-b-2 border-gray-200 w-full">
        <Link
          onClick={handleClose}
          to="testimonios"
          smooth
          offset={-80}
          duration={500}
          className="block py-4 hover:text-blue-500 transition-colors font-montserrat"
        >
          Testimonios
        </Link>
      </li>

      {/* CTA con colores coherentes */}
      <div className="py-6">
        <Link
          onClick={handleClose}
          to="cta-final"
          smooth
          offset={-80}
          duration={500}
        >
          <button className="w-full bg-gradient-to-r from-blue-500 to-purple-800 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-900 transition-all">
            Quiero mi landing inteligente
          </button>
        </Link>
      </div>
    </ul>
  );
}

