import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import PatientServices from '../components/PatientServices';
import Contact from '../components/Contact';

const services = [
  {
    id: 'pnl',
    label: 'Programación Neurolingüística',
    shortLabel: 'PNL',
    badge: 'Servicio Principal',
    image: '/pnl_session.png',
    color: 'orange',
    description: 'La PNL es una de las herramientas más potentes del mundo para transformar conductas, eliminar fobias y reprogramar el diálogo interno. A diferencia de la psicología tradicional, no te pide revivir el trauma durante años. En pocas sesiones bien dirigidas, detectamos el patrón automático que sabotea tu vida y lo sustituimos por una respuesta nueva, consciente y elegida por ti.',
    benefits: [
      'Elimina bloqueos mentales y fobias específicas',
      'Reprograma creencias limitantes profundas',
      'Técnicas de anclaje emocional positivo',
      'Gestión de estados internos bajo presión',
      'Comunicación consciente y asertiva',
    ],
    ideal: 'Profesionales y emprendedores que sienten que algo "desde adentro" los frena a pesar de su esfuerzo.',
    sessions: '4 a 8 sesiones',
    format: 'Online · Presencial en Lima'
  },
  {
    id: 'holistica',
    label: 'Terapia Holística Integrativa',
    shortLabel: 'Holística',
    badge: 'Enfoque de 360°',
    image: '/holistic_therapy.png',
    color: 'rose',
    description: 'La Terapia Holística aborda al ser humano como una unidad completa: mente, cuerpo y campo energético. Mi metodología integrativa combina herramientas de gestión emocional, trabajo corporal consciente y liberación energética para que vuelvas a fluir desde adentro hacia afuera, recuperando tu vitalidad natural.',
    benefits: [
      'Liberación de tensión emocional somatizada',
      'Equilibrio energético y mejora de vitalidad',
      'Gestión del estrés crónico y agotamiento',
      'Reconexión con el bienestar natural del cuerpo',
      'Profunda sensación de paz y calma sostenida',
    ],
    ideal: 'Personas que se sienten "apagadas", con ansiedad, dolencias sin causa médica o desconectadas de su propio cuerpo.',
    sessions: '6 a 10 sesiones',
    format: 'Online · Presencial en Lima'
  },
  {
    id: 'coaching',
    label: 'Coaching de Vida y Propósito',
    shortLabel: 'Life Coaching',
    badge: 'Claridad y Acción',
    image: '/therapist_profile.png',
    color: 'amber',
    description: 'El Coaching de Vida es el puente entre quien eres hoy y quien quieres ser mañana. Con preguntas poderosas y metodología ICF, te ayudo a clarificar tu propósito, definir el plan de acción exacto y mantener la motivación para cumplirlo. Es la diferencia concreta entre soñar y ejecutar con intención.',
    benefits: [
      'Diseño de plan de vida con metas alcanzables',
      'Claridad sobre tu propósito y dirección vital',
      'Accountability semanal para sostener el avance',
      'Estrategias de hábitos de alto rendimiento',
      'Trabajo con valores, identidad y visión de futuro',
    ],
    ideal: 'Quienes sienten que su vida carece de dirección o quieren un gran cambio pero no saben por dónde comenzar.',
    sessions: '8 a 12 sesiones',
    format: 'Online · Presencial en Lima'
  },
  {
    id: 'linaje',
    label: 'Sanación de Linaje',
    shortLabel: 'Linaje',
    badge: 'Liberación Transgeneracional',
    image: '/hero_therapy_details.png',
    color: 'stone',
    description: 'Cargamos inconscientemente los dolores, miedos y lealtades de nuestros antepasados. Repetimos sus patrones relacionales, económicos y emocionales sin saber por qué. La Sanación de Linaje identifica estas "herencias invisibles" y las disuelve con amor y consciencia, para que puedas vivir tu propia historia sin las cadenas del pasado familiar.',
    benefits: [
      'Identificación de lealtades invisibles al sistema familiar',
      'Liberación de mandatos y votos inconscientes heredados',
      'Sanación de patrones relacionales repetitivos',
      'Reparación del vínculo con la figura materna y paterna',
      'Reconexión con tu identidad separada de tu linaje',
    ],
    ideal: 'Personas que repiten los mismos patrones de sus padres (en pareja, dinero, salud) y sienten que cargan un peso que no les pertenece.',
    sessions: '6 a 10 sesiones',
    format: 'Online · Presencial en Lima'
  },
  {
    id: 'emocional',
    label: 'Inteligencia Emocional',
    shortLabel: 'Emocional',
    badge: 'Equilibrio Interior',
    image: '/hero_therapy_abstract.png',
    color: 'orange',
    description: 'La inteligencia emocional no es "controlar" tus emociones, sino aprender a habitarlas con conciencia para que no te desborden. Trabajamos el manejo del estrés crónico, la ansiedad, los ataques de pánico y los colapsos emocionales, instalando recursos internos para que puedas navegar cualquier tormenta sin perder tu centro.',
    benefits: [
      'Herramientas de regulación en momentos de crisis',
      'Gestión consciente de la ansiedad y el estrés',
      'Técnicas de respiración y somatic awareness',
      'Transformación de la culpa, el miedo y la vergüenza',
      'Construcción de una base de seguridad emocional interna',
    ],
    ideal: 'Personas que se sienten "al límite", con ataques de ansiedad frecuentes, irritabilidad o dificultad para regular sus respuestas emocionales.',
    sessions: '5 a 8 sesiones',
    format: 'Online · Presencial en Lima'
  },
  {
    id: 'abundancia',
    label: 'Reprogramación de Abundancia',
    shortLabel: 'Abundancia',
    badge: 'Mentalidad Próspera',
    image: '/hero_therapy.png',
    color: 'amber',
    description: 'Muchas personas trabajan duramente pero siguen atrapadas en ciclos de escasez o autosabotaje económico. Esto tiene raíces en el inconsciente: mandatos como "el dinero es sucio" o "no merezco prosperidad". Reprogramamos esas memorias para que la abundancia deje de ser algo externo y se convierta en tu vibración natural y sostenida.',
    benefits: [
      'Limpieza de "votos de pobreza" inconscientes',
      'Reprogramación del sentido de merecimiento económico',
      'Sanación de la relación multigeneracional con el dinero',
      'Instalación de mentalidad de abundancia sostenida',
      'Técnicas de visualización y anclaje de prosperidad',
    ],
    ideal: 'Quienes no logran retener dinero, sienten culpa al cobrar bien o permanecen en escasez a pesar de esforzarse.',
    sessions: '6 a 8 sesiones',
    format: 'Online · Presencial en Lima'
  },
];

const EspecialidadesPage = () => {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <main className="bg-white">
      <PageHeader
        title="Herramientas Clínicas"
        subtitle="Seis disciplinas integradas para acompañarte en cada dimensión de tu transformación personal."
      />

      {/* ─── Servicios: index horizontal + panel two-column ─── */}
      <section className="section-pad bg-white">
        <div className="container-site">

          {/* ── Magazine-style horizontal index ── */}
          <div className="border-b border-stone-200 mb-16 overflow-x-auto no-scrollbar">
            <div className="flex gap-0 min-w-max">
              {services.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => setActive(i)}
                  className={`flex items-center gap-3 px-6 py-5 text-left border-b-2 transition-all duration-300 flex-shrink-0 group ${
                    active === i
                      ? 'border-orange-600 text-stone-900'
                      : 'border-transparent text-stone-400 hover:text-stone-700 hover:border-stone-300'
                  }`}
                >
                  <span className={`font-serif italic text-lg leading-none transition-colors ${
                    active === i ? 'text-orange-500' : 'text-stone-300 group-hover:text-stone-400'
                  }`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className={`text-sm font-semibold tracking-wide whitespace-nowrap ${
                    active === i ? 'text-stone-900' : ''
                  }`}>
                    {s.shortLabel}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* ── Two-column detail panel ── */}
          <div key={current.id} className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

            {/* LEFT: All text content */}
            <div className="flex flex-col">

              {/* Badge + Title */}
              <div className="mb-10 pb-10 border-b border-stone-100">
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-orange-600 mb-4 block">
                  {current.badge}
                </span>
                <h2 className="text-4xl md:text-5xl font-serif text-stone-800 leading-[1.1] mb-6">
                  {current.label}
                </h2>
                <p className="text-stone-500 font-light leading-[1.9] text-[17px]">
                  {current.description}
                </p>
              </div>

              {/* Benefits list */}
              <div className="mb-10 pb-10 border-b border-stone-100">
                <p className="text-[10px] font-bold tracking-widest text-stone-400 uppercase mb-6">
                  ¿Qué trabajamos juntos?
                </p>
                <div className="space-y-0 divide-y divide-stone-100">
                  {current.benefits.map((b, i) => (
                    <div key={i} className="flex items-start gap-5 py-4 group">
                      <span className="font-serif text-xl italic text-orange-300 group-hover:text-orange-500 transition-colors duration-300 leading-none mt-0.5 flex-shrink-0 w-7">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="text-stone-600 font-light text-[15px] leading-relaxed">{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Info — elegant modern card */}
              <div className="mb-10 bg-white border border-stone-150 rounded-[1.5rem] p-8 lg:p-10 shadow-[0_12px_40px_rgba(0,0,0,0.04)] flex flex-col gap-8">
                
                {/* Para quién */}
                <div>
                  <h4 className="text-[10px] font-bold tracking-[0.2em] text-stone-400 uppercase mb-3 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400"></span>
                    Perfil Ideal
                  </h4>
                  <p className="text-stone-600 leading-relaxed font-light md:text-lg">
                    {current.ideal}
                  </p>
                </div>

                <div className="h-px w-full bg-stone-100"></div>

                {/* Bottom stats split */}
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <span className="text-[10px] font-bold tracking-[0.2em] text-stone-400 uppercase mb-2 block">
                      Tiempo estimado
                    </span>
                    <span className="font-serif italic text-orange-600 text-2xl">
                      {current.sessions}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold tracking-[0.2em] text-stone-400 uppercase mb-2 block">
                      Enfoque de sesión
                    </span>
                    <span className="text-stone-800 font-medium text-sm md:text-base">
                      {current.format}
                    </span>
                  </div>
                </div>

              </div>


              {/* CTA buttons */}
              <div className="flex gap-4 flex-wrap">
                <button className="btn-primary">Consultar Disponibilidad</button>
                <button
                  onClick={() => setActive((active + 1) % services.length)}
                  className="btn-ghost"
                >
                  Siguiente →
                </button>
              </div>

            </div>

            {/* RIGHT: Image */}
            <div className="relative group lg:sticky lg:top-28">
              {/* Offset decorative frame */}
              <div className="absolute inset-0 bg-orange-100/60 rounded-[2rem] transform rotate-2 translate-x-4 translate-y-4 group-hover:rotate-3 transition-transform duration-700"></div>
              <div className="relative h-[520px] lg:h-[620px] rounded-[2rem] overflow-hidden shadow-2xl">
                <img
                  src={current.image}
                  alt={current.label}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-[20s]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 to-transparent"></div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ─── Ruta de Reinvención ─── */}
      <section className="py-24 lg:py-32 bg-[#FDFBF7] border-y border-stone-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-xl">
              <span className="text-orange-600 tracking-widest uppercase text-xs font-bold mb-4 block">Secuencia Terapéutica</span>
              <h3 className="text-4xl md:text-5xl font-serif text-stone-800 leading-tight">
                Tu Ruta de <br className="hidden md:block"/><span className="italic text-orange-600">Reinvención</span>
              </h3>
            </div>
            <p className="text-stone-500 font-light max-w-sm md:text-right text-lg">
              No dejamos tu sanación al azar. Seguimos un marco de trabajo probado para resultados sustentables.
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8 lg:gap-12 relative">
            <div className="hidden md:block absolute top-[60px] left-8 right-8 h-px bg-stone-200 z-0"></div>
            {[
              { title: 'Exploración', desc: 'Sesión inicial gratuita donde mapeamos juntas la raíz de tu estancamiento.' },
              { title: 'Diagnóstico', desc: 'Identificamos el patrón central activo y definimos las herramientas más adecuadas.' },
              { title: 'Reprogramación', desc: 'Sesiones profundas de PNL, trabajo holístico y anclaje de nuevas conductas.' },
              { title: 'Autonomía', desc: 'Recibes herramientas propias para seguir creciendo de forma completamente libre.' }
            ].map((step, i) => (
              <div key={i} className="relative z-10 p-6 group">
                <div className="w-16 h-16 rounded-full bg-white border border-orange-200 text-xl font-serif text-orange-400 flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 group-hover:bg-orange-600 group-hover:text-white group-hover:border-orange-600 transition-all duration-500">
                  {i + 1}
                </div>
                <h4 className="text-xl font-serif text-stone-800 mb-3">{step.title}</h4>
                <p className="text-stone-500 font-light text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PatientServices />
      <Contact />
    </main>
  );
};

export default EspecialidadesPage;
