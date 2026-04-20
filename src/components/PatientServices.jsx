import React from 'react';
import useReveal from '../hooks/useReveal';

const PatientServices = () => {
  const cardRef  = useReveal();
  const textRef  = useReveal();

  return (
    <section id="services" className="section-pad bg-[#1C1A18] relative overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-orange-900/15 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-rose-900/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container-site relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* ── App card mock-up ── */}
          <div ref={cardRef} className="reveal reveal-left order-2 lg:order-1 relative">
            <div className="absolute inset-0 bg-stone-800/70 rounded-[2rem] transform -rotate-2 scale-105 border border-stone-700/40"></div>
            <div className="bg-[#FDFBF7] p-10 rounded-[2rem] shadow-2xl relative">

              <div className="flex justify-between items-center border-b border-stone-200 pb-5 mb-7">
                <div>
                  <p className="text-[10px] tracking-widest text-orange-600 uppercase font-bold mb-1">Próxima Sesión</p>
                  <h4 className="font-serif text-xl text-stone-900 leading-none">Miércoles, 15 Nov.</h4>
                </div>
                <div className="w-11 h-11 rounded-full bg-orange-100 flex items-center justify-center">
                  <div className="w-3.5 h-3.5 rounded-full bg-orange-500 animate-pulse"></div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <button className="w-full py-4 px-6 bg-orange-600 text-white rounded-full text-xs font-bold tracking-widest uppercase hover:bg-stone-900 hover:-translate-y-0.5 transition-all duration-300 shadow-lg shadow-orange-900/20">
                  Ingresar a Sesión Virtual
                </button>
                <button className="w-full py-4 border-2 border-stone-200 text-stone-600 rounded-full text-xs font-bold tracking-widest uppercase hover:border-orange-400 hover:text-orange-700 transition-all duration-300">
                  Reservar Nuevo Espacio
                </button>
              </div>
            </div>
          </div>

          {/* ── Copy ── */}
          <div ref={textRef} className="reveal reveal-right order-1 lg:order-2">
            <div className="eyebrow mb-8" style={{ color: '#fb923c' }}>
              Portal del Paciente
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#FDFBF7] leading-[1.1] mb-8">
              Diseñado para{' '}
              <span className="text-orange-400 italic">tu paz mental.</span>
            </h2>

            <p className="text-[17px] text-stone-400 font-light mb-10 leading-relaxed">
              Tu proceso de sanación debe fluir sin estrés ni distracciones. Centralicé todo el sistema para brindarte
              soporte continuo antes, durante y después de nuestras sesiones.
            </p>

            <div className="space-y-0 divide-y divide-stone-800/60">
              {[
                { num: '01', title: 'Autogestión de Horarios', desc: 'Reserva o reprograma tus sesiones de PNL o Terapia Holística adaptándolas a tu ritmo de vida — sin intermediarios, sin esperas.' },
                { num: '02', title: 'Conexión 100% Segura',   desc: 'Transmisiones, expedientes y ejercicios con encriptación de extremo a extremo para salvaguardar tu absoluta confidencialidad.' },
                { num: '03', title: 'Acceso Permanente',      desc: 'Consulta tus recursos terapéuticos, ejercicios y notas de sesión en cualquier momento, desde cualquier dispositivo.' },
              ].map((f, i) => (
                <div key={i} className="flex gap-6 py-8 group">
                  <span className="font-serif text-3xl italic text-orange-500/40 group-hover:text-orange-400 transition-colors duration-500 leading-none mt-1 flex-shrink-0 w-10">
                    {f.num}
                  </span>
                  <div>
                    <h4 className="text-lg font-serif text-[#FDFBF7] mb-2 group-hover:text-orange-300 transition-colors duration-300">{f.title}</h4>
                    <p className="text-stone-400 font-light leading-relaxed text-[15px]">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default PatientServices;
