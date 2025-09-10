import { Menu, X } from "heroicons-react";
import { useState } from "react";
import { NavbarLinks } from "./NavbarLinks";
import React from "react";
import { NavHandlers } from "./NavHandlers";

function Navbar() {
  const [nav, setNav] = useState(false);

  const handleClick = () => setNav(!nav);
  const handleClose = () => setNav(!nav);

  const hamburgerMenu = !nav ? (
    <Menu onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined} />
  ) : (
    <X onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined} />
  );
  const hamburger = <div className="w-5">{hamburgerMenu}</div>;

  return (
    <div className="w-screen h-20 z-50 bg-white/95 backdrop-blur-sm fixed drop-shadow-lg border-b border-gray-100">
      <div className="px-6 flex justify-between items-center w-full h-full">
        <NavbarLinks />
        
        {/* CTA Button - Desktop con colores coherentes */}
        <div className="hidden md:block">
          <button className="bg-gradient-to-r from-blue-500 to-purple-800 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-900 transition-all transform hover:scale-105">
            Empezar ahora
          </button>
        </div>
        
        {/* Mobile Menu Button */}
        <div className="md:hidden mr-4" onClick={handleClick}>
          {hamburger}
        </div>
      </div>
      <NavHandlers nav={nav} handleClose={handleClose} />
    </div>
  );
}

export default Navbar;

