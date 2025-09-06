import React from "react";

export default function Hero() {
  return (
    <section className="h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-500 flex items-center justify-center text-white">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Tu Landing Page profesional<br />
          <span className="text-cyan-300">en solo 72h</span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
          Diseños que venden cursos y talleres, sin dolores técnicos ni esperas largas.
        </p>
        
        <button className="bg-white text-indigo-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-xl shadow-xl transition-all duration-300">
          Quiero mi landing ahora
        </button>
      </div>
    </section>
  );
}
