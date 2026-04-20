import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const coreData = [
  {
    title: 'Coach de Vida',
    description: 'Caminaremos de la mano para que identifiques tu propósito. Planes de acción efectivos para materializar tus más anhelados sueños.',
    tag: 'Propósito',
    accent: '#EA580C',        // orange-600
    bg: '#FFF7ED',            // orange-50
    border: 'rgba(234,88,12,0.15)',
    numColor: 'rgba(234,88,12,0.18)',
  },
  {
    title: 'Terapia Holística',
    description: 'Un enfoque integral que sana mente, cuerpo y energía. Desbloquea barreras invisibles para encontrar la verdadera paz interior.',
    tag: 'Sanación',
    accent: '#57534E',        // stone-600
    bg: '#FAFAF9',
    border: 'rgba(120,113,108,0.15)',
    numColor: 'rgba(120,113,108,0.15)',
  },
  {
    title: 'PNL — Programación',
    description: 'Reescribe los patrones de tu mente. Transforma hábitos limitantes y miedos en tus mejores herramientas de expansión personal.',
    tag: 'Reprogramación',
    accent: '#B45309',        // amber-700
    bg: '#FFFBEB',
    border: 'rgba(180,83,9,0.15)',
    numColor: 'rgba(180,83,9,0.15)',
  },
  {
    title: 'Sanación de Linaje',
    description: 'Reconoce y sana cargas intergeneracionales. Libérate de patrones familiares repetitivos para vivir tu propia historia.',
    tag: 'Transgeneracional',
    accent: '#9F1239',        // rose-800
    bg: '#FFF1F2',
    border: 'rgba(159,18,57,0.12)',
    numColor: 'rgba(159,18,57,0.12)',
  },
  {
    title: 'Inteligencia Emocional',
    description: 'Gestiona el estrés, la ansiedad y el desborde emocional. Herramientas concretas para sostenerte en el día a día.',
    tag: 'Equilibrio',
    accent: '#C2410C',        // orange-700
    bg: '#FFF7ED',
    border: 'rgba(194,65,12,0.15)',
    numColor: 'rgba(194,65,12,0.15)',
  },
  {
    title: 'Abundancia y Creencias',
    description: 'Desprograma la escasez. Alinea tu mentalidad con el merecimiento, la prosperidad y la abundancia que ya te pertenece.',
    tag: 'Prosperidad',
    accent: '#92400E',        // amber-800
    bg: '#FFFBEB',
    border: 'rgba(146,64,14,0.15)',
    numColor: 'rgba(146,64,14,0.13)',
  }
];

// 4× copies for smooth infinite loop
const infiniteData = [...coreData, ...coreData, ...coreData, ...coreData];

const Specialties = () => {
  const scrollContainer = useRef(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const animationRef = useRef();

  useEffect(() => {
    const el = scrollContainer.current;
    if (!el) return;
    if (el.scrollLeft === 0) el.scrollLeft = el.scrollWidth / 4;

    const loop = () => {
      if (isAutoPlaying) {
        el.scrollLeft += 0.9;
        if (el.scrollLeft >= (el.scrollWidth / 4) * 3) el.scrollLeft -= el.scrollWidth / 4;
        if (el.scrollLeft <= el.scrollWidth / 4)        el.scrollLeft += el.scrollWidth / 4;
      }
      animationRef.current = requestAnimationFrame(loop);
    };

    animationRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animationRef.current);
  }, [isAutoPlaying]);

  return (
    <section id="specialties" className="py-28 lg:py-40 relative overflow-hidden" style={{ background: '#FDFBF7' }}>

      {/* ── ambient glow ── */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-orange-100/60 rounded-full blur-[120px] pointer-events-none"></div>

      {/* ── Header ── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-16">

          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-orange-400 block"></span>
              <span className="text-orange-600 tracking-widest uppercase text-xs font-bold">Herramientas Clínicas</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-serif text-stone-800 leading-[1.1]">
              Todo lo que puedo hacer{' '}
              <span className="italic text-orange-600">por ti.</span>
            </h2>
          </div>

          <div className="flex items-center gap-6">
            <Link
              to="/especialidades"
              className="group inline-flex items-center gap-3 text-xs font-bold tracking-widest uppercase text-stone-500 hover:text-orange-600 transition-colors"
            >
              Ver todos los servicios
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

        </div>
      </div>

      {/* ── Slider ── */}
      <div
        className="w-full relative cursor-grab active:cursor-grabbing"
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
        onTouchStart={() => setIsAutoPlaying(false)}
        onTouchEnd={() => setIsAutoPlaying(true)}
      >
        {/* Left / Right fades */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#FDFBF7] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#FDFBF7] to-transparent z-10 pointer-events-none"></div>

        <div
          ref={scrollContainer}
          className="flex gap-5 md:gap-6 overflow-x-auto px-6 pb-10 pt-2 select-none"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <style>{`.hide-scroll::-webkit-scrollbar{display:none}`}</style>

          {infiniteData.map((item, index) => (
            <div
              key={index}
              className="group flex-none w-[78vw] sm:w-[340px] lg:w-[360px] rounded-[2rem] overflow-hidden"
              style={{
                background: item.bg,
                border: `1px solid ${item.border}`,
                boxShadow: `0 4px 40px 0 rgba(0,0,0,0.04)`
              }}
            >
              {/* Top accent bar */}
              <div className="h-1 w-full" style={{ background: item.accent, opacity: 0.7 }}></div>

              <div className="p-8 lg:p-10 flex flex-col h-full pointer-events-none">
                {/* Tag pill */}
                <div className="mb-6">
                  <span
                    className="text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1.5 rounded-full"
                    style={{ background: item.border, color: item.accent }}
                  >
                    {item.tag}
                  </span>
                </div>

                {/* Big number */}
                <span
                  className="font-serif text-[5rem] italic leading-none mb-4 block"
                  style={{ color: item.numColor }}
                >
                  {String((index % coreData.length) + 1).padStart(2, '0')}
                </span>

                {/* Title */}
                <h3
                  className="font-serif text-2xl leading-tight mb-4"
                  style={{ color: item.accent }}
                >
                  {item.title}
                </h3>

                {/* Divider */}
                <div className="h-px w-10 mb-5" style={{ background: item.border }}></div>

                {/* Description */}
                <p className="text-stone-500 font-light leading-relaxed text-[15px] flex-grow">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

    </section>
  );
};

export default Specialties;
