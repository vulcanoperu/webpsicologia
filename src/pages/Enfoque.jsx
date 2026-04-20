import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import About from '../components/About';
import Contact from '../components/Contact';

const faqs = [
  {
    q: '¿Cuántas sesiones necesitaré para ver resultados reales?',
    a: 'Depende del tema a trabajar y la profundidad del patrón. Para bloqueos específicos (fobia, hábito) se pueden ver cambios en 3 a 5 sesiones de PNL. Para procesos más integrales de vida y propósito, el acompañamiento ideal es de 2 a 4 meses. En la sesión exploratoria gratuita definimos juntas el plan más adecuado para ti.'
  },
  {
    q: '¿Las sesiones online son igual de efectivas que las presenciales?',
    a: 'Sí, completamente. Más del 80% de mis pacientes trabajan conmigo en línea desde distintos países. La profundidad del proceso terapéutico no depende del espacio físico, sino de la calidad del vínculo y de las herramientas. Solo necesitas un espacio privado, tranquilo y buena conexión a internet.'
  },
  {
    q: '¿La PNL es lo mismo que la psicología tradicional o la psiquiatría?',
    a: 'No. La PNL (Programación Neurolingüística) es una metodología de transformación conductual y emocional diferente a la psicología clínica. No se enfoca en el diagnóstico ni en revivir el trauma, sino en identificar el patrón que te limita hoy y reprogramarlo de raíz. No reemplaza tratamientos médicos o psiquiátricos en casos que los requieran.'
  },
  {
    q: '¿Qué pasa si no he hecho terapia antes? ¿Soy candidata?',
    a: 'Absolutamente sí. De hecho, muchas personas llegan sin experiencia previa en terapia. No necesitas diagnóstico, historial clínico ni ningún requisito previo. Solo una disposición honesta de querer cambiar algo en tu vida. Empezamos desde donde estás, con lo que tienes.'
  },
  {
    q: '¿Cómo sé cuál es el servicio que más me conviene?',
    a: 'Para eso existe la sesión de exploración inicial gratuita. En 30–40 minutos de conversación, identificamos juntas cuál herramienta (PNL, Holística, Coaching o Reprogramación de Abundancia) responde mejor a tu situación específica. No tomes una decisión a ciegas: hablemos primero.'
  }
];

const MethodStep = ({ number, title, subtitle, detail }) => (
  <div className="flex gap-8 group py-8 border-b border-stone-100 last:border-0">
    <span className="font-serif text-5xl text-orange-200 group-hover:text-orange-400 transition-colors duration-500 flex-shrink-0 leading-none mt-1">{number}</span>
    <div>
      <p className="text-xs tracking-widest font-bold text-orange-600 uppercase mb-2">{subtitle}</p>
      <h4 className="text-2xl font-serif text-stone-800 mb-3">{title}</h4>
      <p className="text-stone-500 font-light leading-relaxed">{detail}</p>
    </div>
  </div>
);

const FaqItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-stone-200 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left py-7 flex justify-between items-center gap-6 group"
      >
        <span className="text-lg font-serif text-stone-800 group-hover:text-orange-700 transition-colors">{q}</span>
        <ChevronDown className={`w-5 h-5 text-stone-400 flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-180 text-orange-600' : ''}`} />
      </button>
      {open && (
        <div className="pb-7 -mt-2">
          <p className="text-stone-500 font-light leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
};

const Enfoque = () => {
  return (
    <main className="bg-[#FDFBF7]">
      <PageHeader
        title="Mi Enfoque"
        subtitle="Entender cómo funcionas es el primer paso para cambiar tu realidad de forma genuina y permanente."
      />

      {/* Bio + foto */}
      <About />

      {/* ─── Los 3 Pilares ─── */}
      <section className="section-pad bg-stone-50 border-y border-stone-100">
        <div className="container-site">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="eyebrow justify-center mb-6">Filosofía de Trabajo</div>
            <h3 className="text-4xl md:text-5xl font-serif text-stone-800 mb-6">
              Los 3 Niveles de tu <span className="italic text-orange-600">Transformación</span>
            </h3>
            <p className="text-stone-500 max-w-2xl mx-auto font-light text-lg">
              Abordamos tu proceso desde un ángulo de 360° para que el cambio no sea temporal, sino una nueva forma de existir.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                n: '01', title: 'El Consciente',
                body: 'Trabajamos con tus metas actuales, definimos tu estado deseado e identificamos los obstáculos de comportamiento que te impiden avanzar. Aquí usamos lenguaje preciso, preguntas poderosas y diseño de plan de acción.',
                tag: 'Coaching de Vida'
              },
              {
                n: '02', title: 'El Subconsciente',
                body: 'A través de PNL, accedemos al archivo profundo donde guardas miedos, mandatos y creencias limitantes. Reescribimos esos "comandos" con nuevas pautas de empoderamiento que ya operan automáticamente a tu favor.',
                tag: 'Programación Neurolingüística'
              },
              {
                n: '03', title: 'La Energía',
                body: 'Liberamos los bloqueos somatizados en tu cuerpo y campo energético. Con trabajo holístico integral, tu energía vital recupera su movimiento natural y dejas de gastar fuerza en contener aquello que deseas soltar.',
                tag: 'Terapia Holística'
              }
            ].map((p, i) => (
              <div key={i} className="bg-white p-10 rounded-[2rem] border border-stone-100 shadow-[0_4px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_40px_rgba(234,88,12,0.1)] hover:-translate-y-2 transition-all duration-500 group">
                <span className="font-serif text-5xl text-orange-200 group-hover:text-orange-400 transition-colors block mb-6">{p.n}</span>
                <span className="text-xs font-bold tracking-widest text-orange-600 uppercase mb-3 block">{p.tag}</span>
                <h4 className="text-2xl font-serif text-stone-800 mb-4">{p.title}</h4>
                <p className="text-stone-500 font-light leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Cómo Trabajo (Paso a Paso detallado) ─── */}
      <section className="section-pad bg-white">
        <div className="container-site grid lg:grid-cols-2 gap-16 items-start">

          <div>
            <div className="eyebrow mb-6">Metodología</div>
            <h3 className="text-4xl lg:text-5xl font-serif text-stone-800 mb-6 leading-tight">
              Cómo trabajo <br/><span className="italic text-orange-500">contigo</span>
            </h3>
            <p className="text-stone-500 font-light leading-relaxed text-lg">
              Cada proceso es único porque cada persona lo es. Sin embargo, utilizo un marco de trabajo flexible y probado que te da estructura sin rigidez, profundidad sin dramatismo y resultados sin dependencia.
            </p>
          </div>

          <div>
            <MethodStep
              number="01"
              subtitle="Primer Contacto"
              title="Sesión Exploratoria Gratuita"
              detail="Conversamos 30–40 minutos para conocernos, entender tu situación y definir si somos el match adecuado para trabajar juntas. Sin compromiso, sin costo."
            />
            <MethodStep
              number="02"
              subtitle="Diagnóstico"
              title="Mapeamos tu Situación"
              detail="Identificamos el patrón central que está generando tu estancamiento o dolor. Aquí usamos ejercicios de PNL, preguntas poderosas y mapeado de creencias activas."
            />
            <MethodStep
              number="03"
              subtitle="Transformación"
              title="Sesiones de Proceso"
              detail="Trabajamos semana a semana en la reprogramación, el anclaje emocional, el trabajo holístico y el diseño de nuevas conductas. Cada sesión construye sobre la anterior."
            />
            <MethodStep
              number="04"
              subtitle="Cierre"
              title="Consolidación y Autonomía"
              detail="Revisamos los cambios sostenidos, reforzamos los nuevos anclajes y te entrego herramientas propias para que sigas creciendo de forma independiente."
            />
          </div>

        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="section-pad bg-stone-50 border-t border-stone-100">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <div className="eyebrow justify-center mb-6">Preguntas Frecuentes</div>
            <h3 className="text-4xl md:text-5xl font-serif text-stone-800">
              Lo que la gente <span className="italic text-orange-600">siempre pregunta</span>
            </h3>
          </div>
          <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-sm border border-stone-100">
            {faqs.map((faq, i) => <FaqItem key={i} {...faq} />)}
          </div>
        </div>
      </section>

      <Contact />
    </main>
  );
};

export default Enfoque;
