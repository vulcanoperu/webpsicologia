import React, { useState, useEffect } from 'react';

function useAvailableSlots() {
  const [slots, setSlots] = useState([]);

  useEffect(() => {
    const loadSlots = () => {
      try {
        const raw = localStorage.getItem('psico_schedule');
        if (raw) {
          const data = JSON.parse(raw);
          
          // Get today's date in local timezone securely
          const d = new Date();
          const today = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
          
          const available = (data.slots || [])
            .filter(s => s.available && s.date >= today)
            .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`))
            .slice(0, 12);
          setSlots(available);
        } else {
          setSlots([]);
        }
      } catch (e) { /* ignore */ }
    };

    // Load initial slots
    loadSlots();

    // Listen to localStorage changes across tabs for live preview!
    window.addEventListener('storage', loadSlots);
    
    // Also periodically poll just in case it modified in the same browser session without remounting
    const interval = setInterval(loadSlots, 2000);

    return () => {
      window.removeEventListener('storage', loadSlots);
      clearInterval(interval);
    };
  }, []);

  return slots;
}

function fmtSlot(slot) {
  const d = new Date(`${slot.date}T${slot.time}`);
  return d.toLocaleDateString('es-PE', { weekday: 'short', day: '2-digit', month: 'short' }) + ' · ' + slot.time;
}

const Contact = () => {
  const availableSlots = useAvailableSlots();
  const [selectedSlot, setSelectedSlot] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-pad bg-[#FDFBF7]">
      <div className="container-site">

        {/* ── Split layout: editorial left + form right ── */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* ── LEFT: Editorial statement ── */}
          <div className="lg:sticky lg:top-32">
            <div className="eyebrow mb-8">Demos el primer paso</div>

            <h2 className="text-5xl md:text-6xl font-serif text-stone-800 leading-[1.05] mb-8">
              ¿Lista para iniciar{' '}
              <span className="italic text-orange-600">tu transformación?</span>
            </h2>

            <p className="text-stone-500 font-light text-lg leading-relaxed mb-12">
              Permítete soltar aquello que ya no te sirve. Cuéntame qué estás viviendo y
              trazamos juntas el mapa hacia tu mejor versión.
            </p>

            {/* Contacto directo */}
            <div className="space-y-0 divide-y divide-stone-200">
              {[
                { label: 'Facebook', value: 'Terapias PNL · Claudia Ochoa', href: 'https://www.facebook.com/TerapiasProgramacionNeurolinguistica' },
                { label: 'Ubicación', value: 'Lima, Perú · Atención Online Global', href: null },
                { label: 'Sesión Exploratoria', value: 'Primera sesión gratuita', href: null },
              ].map((item, i) => (
                <div key={i} className="py-6 flex items-start justify-between group">
                  <span className="text-[10px] font-bold tracking-widest uppercase text-stone-400 pt-0.5 w-32 flex-shrink-0">
                    {item.label}
                  </span>
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noreferrer"
                       className="text-stone-700 font-light text-sm hover:text-orange-600 transition-colors text-right">
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-stone-700 font-light text-sm text-right">{item.value}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Form card ── */}
          <div className="bg-white rounded-[2rem] p-10 lg:p-12 border border-stone-100 shadow-[0_8px_60px_rgba(0,0,0,0.06)]">

            {submitted ? (
              /* ── Success state ── */
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-orange-50 border border-orange-100 flex items-center justify-center mx-auto mb-6">
                  <svg className="w-7 h-7 text-orange-500" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl text-stone-800 mb-3">¡Mensaje enviado!</h3>
                <p className="text-stone-500 font-light text-sm leading-relaxed">
                  Gracias por escribirme. Te responderé en menos de 24h para confirmar tu cita.
                </p>
              </div>
            ) : (
              <>
                <h3 className="font-serif text-2xl text-stone-800 mb-8">Escríbeme</h3>

                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div>
                    <label htmlFor="cnt-name" className="text-[10px] uppercase tracking-widest text-stone-400 mb-2 block">
                      Nombre Completo
                    </label>
                    <input
                      type="text" id="cnt-name" required
                      placeholder="Ej. María Pérez"
                      className="w-full bg-stone-50 border border-stone-200 rounded-2xl px-5 py-4 text-stone-800 text-sm placeholder-stone-400 focus:outline-none focus:border-orange-400 focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="cnt-email" className="text-[10px] uppercase tracking-widest text-stone-400 mb-2 block">
                      Correo Electrónico
                    </label>
                    <input
                      type="email" id="cnt-email" required
                      placeholder="hola@ejemplo.com"
                      className="w-full bg-stone-50 border border-stone-200 rounded-2xl px-5 py-4 text-stone-800 text-sm placeholder-stone-400 focus:outline-none focus:border-orange-400 focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="cnt-interest" className="text-[10px] uppercase tracking-widest text-stone-400 mb-2 block">
                      Área de Trabajo
                    </label>
                    <select
                      id="cnt-interest"
                      className="w-full bg-stone-50 border border-stone-200 rounded-2xl px-5 py-4 text-stone-700 text-sm appearance-none focus:outline-none focus:border-orange-400 focus:bg-white transition-colors"
                    >
                      <option value="">Selecciona el área a trabajar...</option>
                      <option value="pnl">Programación Neurolingüística (PNL)</option>
                      <option value="holistica">Terapia Holística / Sanación</option>
                      <option value="emocional">Gestión de Ansiedad / Emociones</option>
                      <option value="linaje">Sanación de Linaje</option>
                      <option value="abundancia">Reprogramación de Abundancia</option>
                    </select>
                  </div>

                  {/* ── Schedule picker (driven by admin panel) ── */}
                  {availableSlots.length > 0 && (
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-stone-400 mb-3 block">
                        Horario preferido
                        <span className="ml-2 text-orange-500 normal-case tracking-normal">
                          ({availableSlots.length} disponibles)
                        </span>
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {availableSlots.map(slot => (
                          <button
                            key={slot.id}
                            type="button"
                            onClick={() => setSelectedSlot(slot.id === selectedSlot ? '' : slot.id)}
                            className={`px-3 py-2.5 rounded-xl text-xs font-medium border transition-all text-left ${
                              selectedSlot === slot.id
                                ? 'bg-orange-600 text-white border-orange-600 shadow-md shadow-orange-900/20'
                                : 'bg-stone-50 text-stone-600 border-stone-200 hover:border-orange-300 hover:text-orange-700'
                            }`}
                          >
                            {fmtSlot(slot)}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <label htmlFor="cnt-message" className="text-[10px] uppercase tracking-widest text-stone-400 mb-2 block">
                      Cuéntame algo sobre ti <span className="text-stone-300">(opcional)</span>
                    </label>
                    <textarea
                      id="cnt-message"
                      rows={4}
                      placeholder="¿Qué estás viviendo? ¿Qué te gustaría cambiar?"
                      className="w-full bg-stone-50 border border-stone-200 rounded-2xl px-5 py-4 text-stone-800 text-sm placeholder-stone-400 focus:outline-none focus:border-orange-400 focus:bg-white transition-colors resize-none"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full justify-center py-5">
                    Solicitar Disponibilidad
                  </button>

                  <p className="text-center text-xs text-stone-400 font-light">
                    Primera sesión exploratoria sin costo · Respuesta en menos de 24h
                  </p>
                </form>
              </>
            )}

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
