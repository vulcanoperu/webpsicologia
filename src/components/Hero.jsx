import React from 'react';

const Hero = () => {
  return (
    <section 
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-stone-900"
    >
      {/* MASSIVE FULL-BACKGROUND IMAGE */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/hero_therapy.png')" }}
      ></div>

      {/* OVERLAY FOR READABILITY (Earth Tones & Dark) */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-stone-900/90 via-stone-900/70 to-transparent"></div>
      <div className="absolute inset-0 z-10 bg-orange-900/20 mix-blend-multiply"></div>

      <div className="max-w-7xl w-full mx-auto px-6 lg:px-12 relative z-20 mt-16">
        
        {/* Text Content */}
        <div className="max-w-2xl flex flex-col items-start">
          <div className="mb-10 inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 shadow-sm px-5 py-2.5 rounded-full animate-fade-up" style={{ animationDelay: '0ms' }}>
            <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse"></span>
            <span className="text-[#FDFBF7] font-medium tracking-widest uppercase text-xs">
              Coach de Vida & Terapeuta Holística
            </span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-[5.5rem] font-serif text-[#FDFBF7] leading-[1.05] mb-8 animate-fade-up" style={{ animationDelay: '120ms' }}>
            Caminaremos de la mano hacia <br />
            <span className="text-orange-400 italic font-light relative inline-block mt-2">
              tus anhelos.
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-stone-300 mb-14 leading-relaxed font-light animate-fade-up" style={{ animationDelay: '240ms' }}>
            A través de las Terapias de Programación Neurolingüística (PNL), te acompaño holísticamente para que puedas cumplir tus metas, sanar bloqueos y reconectar con tus sueños.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto animate-fade-up" style={{ animationDelay: '360ms' }}>
            <button className="px-12 py-5 bg-orange-600 shadow-xl shadow-orange-900/50 hover:-translate-y-1 hover:shadow-2xl hover:shadow-orange-900/60 text-[#FDFBF7] rounded-full text-sm font-bold tracking-widest uppercase transition-all duration-300 border border-orange-500">
              Agendar Sesión
            </button>
            <button className="px-12 py-5 bg-transparent backdrop-blur-sm border border-stone-400 hover:border-[#FDFBF7] hover:bg-white/5 text-[#FDFBF7] rounded-full text-sm font-bold tracking-widest uppercase transition-all duration-300">
              Ver Tratamientos
            </button>
          </div>
        </div>

      </div>

      {/* Aesthetic bottom shadow to blend with the next section */}
      <div className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-[#FDFBF7] to-transparent z-20 pointer-events-none"></div>

    </section>
  );
};

export default Hero;
