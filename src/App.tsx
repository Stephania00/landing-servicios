import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PainPoint from "./components/PainPoint";    // ✅ Correcto
import Services from "./components/Services";      // ✅ Correcto  
import Testimonials from "./components/Testimonials"; // ✅ Correcto
import CtaFinal from "./components/CtaFinal";      // ✅ Correcto
import Footer from "./components/Footer";          // ✅ Correcto

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <PainPoint />      {/* Era About - "Mientras lees esto..." */}
      <Services />       {/* Era Support - "Paquetes de servicios" */}
      <Testimonials />   {/* Era Pricing - "Casos de Éxito Reales" */}
      <CtaFinal />       {/* Formulario final */}  
      <Footer />
    </>
  );
}

