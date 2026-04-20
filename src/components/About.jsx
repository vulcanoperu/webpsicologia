import React from 'react';
import useReveal from '../hooks/useReveal';

const About = () => {
  const imgRef    = useReveal();
  const textRef   = useReveal();
  const statsRef  = useReveal();

  return (
    <section id="about" className="section-pad bg-[#FDFBF7] relative overflow-hidden">
      <div className="container-site relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* ── Image ── */}
          <div ref={imgRef} className="reveal reveal-left relative group">
            <div className="absolute inset-0 bg-stone-200/50 rounded-[2rem] transform rotate-3 translate-x-4 translate-y-4 group-hover:rotate-6 transition-transform duration-700"></div>
            <div className="relative h-[580px] w-full rounded-[2rem] overflow-hidden shadow-2xl">
              <img
                src="/therapist_profile.png"
                alt="Claudia Ochoa — Terapeuta Holística"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-[20s]"
              />
              <div className="absolute inset-0 bg-orange-900/10 mix-blend-multiply"></div>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-7 rounded-2xl shadow-xl w-56 border border-stone-100">
              <p className="text-orange-600 text-[10px] font-bold tracking-widest uppercase mb-2">Mi Misión</p>
              <p className="font-serif text-base text-stone-800 leading-snug">Guiarte a reconectar con tu esencia más pura.</p>
            </div>
          </div>

          {/* ── Text ── */}
          <div ref={textRef} className="reveal reveal-right flex flex-col justify-center">
            <div className="eyebrow mb-8">Mi Enfoque y Experiencia</div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-stone-800 leading-[1.1] mb-8">
              No estás rot@,<br className="hidden md:block" />
              sólo estás{' '}
              <span className="text-orange-600 italic">programad@.</span>
            </h2>

            <div className="space-y-5 text-[17px] text-stone-500 font-light leading-relaxed mb-10">
              <p>
                A lo largo de mis años como <strong>Coach de Vida y Terapeuta Holística</strong>, he comprobado que el
                sufrimiento humano casi siempre nace de las historias que nos contamos y de creencias limitantes
                ancladas en el subconsciente.
              </p>
              <p>
                Mi experiencia fusiona el rigor de la <strong>Programación Neurolingüística (PNL)</strong> con la
                sensibilidad de la Terapia Holística, abordando tus bloqueos desde la razón, el cuerpo y la energía.
              </p>
              <p>
                Creo en un espacio seguro, humano y libre de juicios. Mi compromiso: dotarte de herramientas concretas
                para que recuperes el volante de tu propia vida.
              </p>
            </div>

            {/* Stats */}
            <div ref={statsRef} className="reveal flex items-center gap-10 pt-8 border-t border-stone-200">
              <div>
                <p className="font-serif text-4xl text-orange-600 italic leading-none">+5</p>
                <p className="text-xs font-bold tracking-widest text-stone-400 uppercase mt-2">Años de práctica</p>
              </div>
              <div className="h-12 w-px bg-stone-200"></div>
              <div>
                <p className="font-serif text-4xl text-orange-600 italic leading-none">+300</p>
                <p className="text-xs font-bold tracking-widest text-stone-400 uppercase mt-2">Vidas acompañadas</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
