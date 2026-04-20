import React from 'react';
import { CalendarClock, ShieldCheck, Video } from 'lucide-react';

const featuresData = [
  {
    title: 'Gestión de Citas y Pagos',
    description: 'Automatiza tus reservaciones. Envía recordatorios por WhatsApp y cobra directamente con Yape o Plin sin intervención manual.',
    icon: CalendarClock,
    color: 'text-indigo-600',
    bg: 'bg-indigo-100/50',
  },
  {
    title: 'Historias Clínicas Seguras',
    description: 'Guarda evoluciones, notas y documentos con tranquilidad. Encriptación de nivel bancario cumpliendo la normativa peruana.',
    icon: ShieldCheck,
    color: 'text-emerald-600',
    bg: 'bg-emerald-100/50',
  },
  {
    title: 'Teleconsulta Integrada',
    description: 'Olvídate de enviar links enredados. Atiende a tus pacientes online con nuestra sala de sesiones segura en un solo clic.',
    icon: Video,
    color: 'text-sky-600',
    bg: 'bg-sky-100/50',
  }
];

const Features = () => {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Todo lo que necesitas para tu <span className="text-indigo-600">práctica privada</span>
          </h2>
          <p className="text-lg text-slate-600">
            Diseñamos cada función pensando en la rutina diaria del profesional de salud mental, liberando tu tiempo para que te enfoques en la terapia.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {featuresData.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index} 
                className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-xl hover:shadow-indigo-100/40 transition-all duration-300 group"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 {feature.bg} group-hover:scale-110 transition-transform`}>
                  <Icon className={`h-7 w-7 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
