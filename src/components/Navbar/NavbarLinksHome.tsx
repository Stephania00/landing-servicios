import React from "react";
import { Link } from "react-scroll";

export function NavbarLinksHome() {
  return (
    <Link
      to="hero"
      smooth
      duration={500}
      className="hover:text-blue-500 transition-colors cursor-pointer font-montserrat"
      rel="noopener noreferrer"
      role="link"
      title="Inicio"
      aria-label="Inicio"
    >
      Inicio
    </Link>
  );
}

