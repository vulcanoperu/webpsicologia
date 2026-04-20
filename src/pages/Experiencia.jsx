import React from 'react';
import PageHeader from '../components/PageHeader';
import SocialProof from '../components/SocialProof';
import Contact from '../components/Contact';

const certifications = [
  { code: 'PNL INTL', title: 'Master Practitioner en PNL', body: 'Certificación internacional con aval de la Asociación Internacional de PNL, que acredita el dominio avanzado de las técnicas de reprogramación neurolingüística.' },
  { code: 'LIFE COACH', title: 'Life Coach Certificada', body: 'Formación en Coaching de Vida con metodología ICF (International Coaching Federation), el estándar ético más alto de la profesión a nivel mundial.' },
  { code: 'HOLÍSTICO', title: 'Terapeuta Holística Avanzada', body: 'Especialización en Terapia Holística Integrativa que abarca el trabajo con el cuerpo, la mente y el campo energético para una sanación completa.' },
];

const timelineItems = [
  { year: '2018', title: 'Inicio de la Práctica', desc: 'Primeras sesiones de acompañamiento terapéutico en Lima. El comienzo de un camino de servicio y aprendizaje continuo.' },
  { year: '2019', title: 'Certificación en PNL', desc: 'Obtención de la certificación internacional como Master Practitioner en Programación Neurolingüística. Nueva dimensión de herramientas.' },
  { year: '2021', title: 'Expansión Online', desc: 'Inicio de las sesiones virtuales. Pacientes de varios países latinoamericanos y España se suman al proceso de transformación.' },
  { year: '2023', title: 'Especialización Holística', desc: 'Profundización en Terapia Holística Integrativa, añadiendo el trabajo con el cuerpo y la energía vital al enfoque terapéutico.' },
  { year: '2024+', title: 'Hoy en Actividad', desc: 'Cientos de personas acompañadas. La práctica sigue creciendo con el mismo compromiso ético y la misma calidez del primer día.' },
];

const ExperienciaPage = () => {
  return (
    <main className="bg-[#FDFBF7]">
      <PageHeader
        title="Mi Experiencia"
        subtitle="Años de compromiso, estudio y práctica al servicio de tu bienestar y transformación."
      />

      {/* ─── Línea de Tiempo ─── */}
      <section className="section-pad bg-white">
        <div className="container-site">
          <div className="flex flex-col lg:flex-row gap-20 items-start">

            <div className="lg:w-5/12">
              <div className="eyebrow mb-6">Trayectoria Profesional</div>
              <h3 className="text-4xl lg:text-5xl font-serif text-stone-800 mb-6 leading-tight">
                Un camino de{' '}
                <span className="italic text-orange-600">crecimiento constante</span>
              </h3>
              <p className="text-stone-500 font-light leading-relaxed text-lg mb-8">
                Cada paso en mi formación y práctica profesional ha sido motivado por un único propósito: ofrecerte las herramientas más efectivas, éticas y profundas para acompañar tu proceso.
              </p>
              <div className="flex gap-10">
                <div>
                  <p className="font-serif text-5xl text-orange-500 italic">+5</p>
                  <p className="text-xs uppercase tracking-widest text-stone-400 mt-1">Años de práctica</p>
                </div>
                <div>
                  <p className="font-serif text-5xl text-orange-500 italic">+300</p>
                  <p className="text-xs uppercase tracking-widest text-stone-400 mt-1">Vidas acompañadas</p>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="lg:w-7/12 relative">
              <div className="absolute left-7 top-0 bottom-0 w-px bg-stone-200 z-0"></div>
              <div className="space-y-0">
                {timelineItems.map((item, i) => (
                  <div key={i} className="relative pl-16 pb-12 last:pb-0 group">
                    <div className="absolute left-0 w-14 h-14 rounded-full bg-white border-2 border-stone-200 group-hover:border-orange-400 flex items-center justify-center z-10 transition-colors duration-300">
                      <span className="font-serif text-xs font-bold text-stone-400 group-hover:text-orange-600 transition-colors">{item.year.replace('+','')}</span>
                    </div>
                    <div className="pt-3">
                      <span className="text-xs font-bold tracking-widest text-orange-600 uppercase">{item.year}</span>
                      <h4 className="text-xl font-serif text-stone-800 mt-1 mb-2">{item.title}</h4>
                      <p className="text-stone-500 font-light leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── Certificaciones ─── */}
      <section className="section-pad bg-stone-50 border-y border-stone-100">
        <div className="container-site">
          <div className="text-center mb-16">
            <div className="eyebrow justify-center mb-6">Respaldo Académico</div>
            <h3 className="text-4xl md:text-5xl font-serif text-stone-800">
              Certificaciones y <span className="italic text-orange-600">Acreditaciones</span>
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {certifications.map((cert, i) => (
              <div key={i} className="bg-white p-10 rounded-[2rem] border border-stone-100 shadow-[0_4px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_40px_rgba(234,88,12,0.1)] hover:-translate-y-2 transition-all duration-500 group flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full border-2 border-stone-200 group-hover:border-orange-400 group-hover:bg-orange-50 flex items-center justify-center mb-6 transition-all duration-500">
                  <span className="text-xs font-bold tracking-widest text-stone-400 group-hover:text-orange-600 transition-colors">{cert.code}</span>
                </div>
                <h4 className="text-xl font-serif text-stone-800 mb-4">{cert.title}</h4>
                <p className="text-stone-500 font-light leading-relaxed text-sm">{cert.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Testimonios ─── */}
      <SocialProof />

      {/* ─── Contacto final ─── */}
      <Contact />
    </main>
  );
};

export default ExperienciaPage;
