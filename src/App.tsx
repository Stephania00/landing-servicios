import React from "react";
import About from "./components/About";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
// import Platform from "./components/Platform"; // ❌ COMENTAR
import Support from "./components/Support";
import Hero from "./components/Hero";
import Pricing from "./components/Pricing";
import CtaFinal from "./components/CtaFinal";  // 🆕 NUEVA SECCIÓN

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Support />       {/* Paquetes de servicios */}
      {/* <Platform /> */} {/* ❌ COMENTAR */}
      <Pricing />       {/* Testimoniales */}
      <CtaFinal />      {/* 🆕 Formulario final */}
      <Footer />
    </>
  );
}
