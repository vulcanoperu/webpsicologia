import React from 'react';
import { Search, Bell, Menu, User, Calendar, MessageSquare, Clock, PlusSquare } from 'lucide-react';

const DashboardPreview = () => {
  return (
    <section id="preview" className="py-20 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Un diseño terapéutico, para ti y para ellos
          </h2>
          <p className="text-lg text-slate-600">
            Una interfaz libre de distracciones, con tonos pasteles y organización intuitiva, diseñada para no agregar carga cognitiva a tu labor.
          </p>
        </div>

        {/* Dashboard Mockup */}
        <div className="relative mx-auto max-w-5xl rounded-[2.5rem] bg-white border border-slate-200/60 shadow-2xl shadow-slate-200/50 p-2 sm:p-4 overflow-hidden">
          
          {/* Inner App Container */}
          <div className="rounded-[2rem] border border-slate-100 bg-slate-50/50 h-[600px] overflow-hidden flex flex-col sm:flex-row">
            
            {/* Sidebar Desktop (Hidden on mobile for the mockup simplicity, or simplified) */}
            <div className="hidden sm:flex flex-col w-64 bg-white border-r border-slate-100 p-6">
              <div className="text-xl font-bold text-indigo-900 mb-10 tracking-tight">PsicoCloud</div>
              <nav className="space-y-2 flex-1">
                {['Dashboard', 'Pacientes', 'Calendario', 'Finanzas', 'Ajustes'].map((item, i) => (
                  <div key={i} className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer ${i === 0 ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'}`}>
                    {item}
                  </div>
                ))}
              </nav>

              <div className="mt-auto pt-6 border-t border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">DR</div>
                <div>
                  <div className="text-sm font-bold text-slate-900">Dr. Rivera</div>
                  <div className="text-xs text-slate-500">Psicólogo Clínico</div>
                </div>
              </div>
            </div>

            {/* Main Content Area Mockup */}
            <div className="flex-1 flex flex-col bg-slate-50/50">
              {/* Header Mockup */}
              <header className="h-20 bg-white/80 backdrop-blur border-b border-slate-100 px-8 flex items-center justify-between">
                <div>
                  <h1 className="text-xl font-bold text-slate-900">Buenos días, Dr. Rivera</h1>
                  <p className="text-sm text-slate-500">Tienes 4 sesiones programadas hoy.</p>
                </div>
                <div className="flex items-center gap-4 text-slate-400">
                  <div className="p-2 cursor-pointer hover:bg-slate-50 rounded-full"><Search className="w-5 h-5" /></div>
                  <div className="p-2 cursor-pointer hover:bg-slate-50 rounded-full"><Bell className="w-5 h-5" /></div>
                </div>
              </header>

              {/* Body Mockup */}
              <div className="p-8 flex-1 overflow-y-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* Left Column (Agenda) */}
                  <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-bold text-slate-900">Próximas Sesiones</h2>
                      <div className="text-indigo-600 text-sm font-medium cursor-pointer">Ver calendario completo</div>
                    </div>
                    
                    <div className="space-y-4">
                      {[
                        { time: '10:00 AM', name: 'Valeria M.', type: 'Terapia Individual', status: 'Confirmado' },
                        { time: '11:30 AM', name: 'Familia Perez', type: 'Terapia Familiar', status: 'Videollamada' },
                        { time: '02:00 PM', name: 'Carlos T.', type: 'Primera Sesión', status: 'Pagado por Yape' }
                      ].map((session, i) => (
                        <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100 flex items-center justify-between hover:shadow-md transition-shadow cursor-pointer">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex flex-col items-center justify-center text-indigo-700">
                              <span className="text-xs font-bold">{session.time.split(' ')[0]}</span>
                              <span className="text-[10px] uppercase font-medium">{session.time.split(' ')[1]}</span>
                            </div>
                            <div>
                              <div className="font-bold text-slate-900">{session.name}</div>
                              <div className="text-sm text-slate-500">{session.type}</div>
                            </div>
                          </div>
                          <div className={`text-xs px-3 py-1 rounded-full font-medium ${
                            session.status.includes('Videollamada') ? 'bg-sky-50 text-sky-600' :
                            session.status.includes('Yape') ? 'bg-purple-50 text-purple-600' :
                            'bg-emerald-50 text-emerald-600'
                          }`}>
                            {session.status}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column (Stats/Quick Actions) */}
                  <div className="space-y-6">
                     <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Ingresos del Mes</h3>
                        <div className="text-3xl font-extrabold text-slate-900 mb-1">S/ 4,250</div>
                        <div className="text-sm text-emerald-500 font-medium flex items-center gap-1">
                          +12% vs mes anterior
                        </div>
                     </div>

                     <div className="bg-indigo-600 p-6 rounded-3xl text-white shadow-lg shadow-indigo-200">
                        <PlusSquare className="w-8 h-8 opacity-80 mb-4" />
                        <h3 className="text-lg font-bold mb-2">Nuevo Paciente</h3>
                        <p className="text-indigo-100 text-sm mb-4">Registra historia e invita a sesión.</p>
                        <button className="w-full py-2 bg-white text-indigo-600 rounded-xl font-bold text-sm hover:bg-slate-50 transition-colors">
                          Crear Registro
                        </button>
                     </div>
                  </div>

                </div>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;
