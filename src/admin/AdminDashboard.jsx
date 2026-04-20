import React, { useEffect, useState } from 'react';
import { patientsStore, tasksStore, scheduleStore } from './hooks/useAdminStore';

const StatCard = ({ label, value, sub, icon, accent = false }) => (
  <div className={`bg-white rounded-2xl p-5 border ${accent ? 'border-orange-100' : 'border-stone-100'}`}>
    <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-4 ${accent ? 'bg-orange-50 text-orange-500' : 'bg-stone-50 text-stone-400'}`}>
      {icon}
    </div>
    <p className="text-2xl font-serif text-stone-800 mb-0.5">{value}</p>
    <p className="text-xs text-stone-500 font-medium">{label}</p>
    {sub && <p className="text-[11px] text-stone-300 mt-0.5">{sub}</p>}
  </div>
);

export default function AdminDashboard() {
  const [patients, setPatients] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [slots, setSlots] = useState([]);

  useEffect(() => {
    setPatients(patientsStore.getAll());
    setTasks(tasksStore.getAll());
    setSlots(scheduleStore.get().slots || []);
  }, []);

  const pendingTasks = tasks.filter(t => t.status === 'pendiente').length;
  const activeSlots = slots.filter(s => s.available).length;
  const totalSessions = patients.reduce((a, p) => a + (p.sessions?.length || 0), 0);

  const recentPatients = [...patients].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);
  const recentTasks    = [...tasks].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);

  const today = new Date().toLocaleDateString('es-PE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto">

      {/* Greeting */}
      <div className="mb-8">
        <h2 className="text-xl font-serif text-stone-800 mb-0.5">Buenos días, Claudia</h2>
        <p className="text-stone-400 text-sm capitalize">{today}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        <StatCard accent label="Pacientes" value={patients.length} sub="registrados"
          icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"/></svg>}
        />
        <StatCard label="Tareas pendientes" value={pendingTasks} sub={`de ${tasks.length} total`}
          icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>}
        />
        <StatCard label="Slots disponibles" value={activeSlots} sub="en agenda pública"
          icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"/></svg>}
        />
        <StatCard label="Sesiones totales" value={totalSessions} sub="registradas"
          icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3"/></svg>}
        />
      </div>

      {/* Tables */}
      <div className="grid lg:grid-cols-2 gap-4">

        {/* Recent patients */}
        <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-stone-50">
            <p className="text-sm font-medium text-stone-700">Últimos pacientes</p>
            <a href="/admin/pacientes" className="text-xs text-orange-500 hover:text-orange-600 transition-colors">Ver todos →</a>
          </div>
          {recentPatients.length === 0 ? (
            <p className="text-stone-300 text-sm text-center py-10">Sin pacientes aún.</p>
          ) : (
            <div className="divide-y divide-stone-50">
              {recentPatients.map(p => (
                <div key={p.id} className="flex items-center gap-3 px-5 py-3.5">
                  <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center text-orange-500 text-xs font-bold flex-shrink-0">
                    {p.name?.charAt(0)?.toUpperCase() || '?'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-stone-700 text-sm truncate">{p.name}</p>
                    <p className="text-stone-300 text-xs">{p.service || '—'} · {p.sessions?.length || 0} sesiones</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent tasks */}
        <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-stone-50">
            <p className="text-sm font-medium text-stone-700">Últimas tareas</p>
            <a href="/admin/tareas" className="text-xs text-orange-500 hover:text-orange-600 transition-colors">Ver todas →</a>
          </div>
          {recentTasks.length === 0 ? (
            <p className="text-stone-300 text-sm text-center py-10">Sin tareas aún.</p>
          ) : (
            <div className="divide-y divide-stone-50">
              {recentTasks.map(t => (
                <div key={t.id} className="flex items-center gap-3 px-5 py-3.5">
                  <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                    t.status === 'completado' ? 'bg-emerald-400' :
                    t.status === 'en_progreso' ? 'bg-blue-400' : 'bg-orange-400'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-stone-700 text-sm truncate">{t.title}</p>
                    <p className="text-stone-300 text-xs">{t.patientName || '—'}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
