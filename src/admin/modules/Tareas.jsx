import React, { useState, useEffect } from 'react';
import { tasksStore, patientsStore } from '../hooks/useAdminStore';

const TASK_TYPES = ['Ejercicio de respiración','Journaling','Lectura recomendada','Meditación','Afirmaciones','Tarea conductual','Otro'];
const STATUS = {
  pendiente:   { label:'Pendiente',   dot:'bg-orange-400', badge:'text-orange-500 bg-orange-50 border-orange-100' },
  en_progreso: { label:'En progreso', dot:'bg-blue-400',   badge:'text-blue-500 bg-blue-50 border-blue-100' },
  completado:  { label:'Completado',  dot:'bg-emerald-400',badge:'text-emerald-600 bg-emerald-50 border-emerald-100' },
};

const emptyTask = { title:'', description:'', type:'', patientId:'', patientName:'', dueDate:'', priority:'normal' };
const inputCls = 'w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-stone-800 text-sm placeholder:text-stone-300 focus:outline-none focus:border-orange-400 focus:bg-white transition-all';

function Field({ label, children }) {
  return <div><label className="block text-[10px] font-bold tracking-widest text-stone-400 uppercase mb-1.5">{label}</label>{children}</div>;
}

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/20 backdrop-blur-sm">
      <div className="bg-white rounded-2xl border border-stone-100 shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100">
          <h3 className="text-stone-800 font-medium text-sm">{title}</h3>
          <button onClick={onClose} className="text-stone-300 hover:text-stone-600 transition-colors text-xl leading-none">×</button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

export default function Tareas() {
  const [tasks, setTasks]     = useState([]);
  const [patients, setPatients] = useState([]);
  const [filter, setFilter]   = useState('all');
  const [modal, setModal]     = useState(false);
  const [form, setForm]       = useState(emptyTask);
  const [toast, setToast]     = useState('');

  const load = () => { setTasks(tasksStore.getAll()); setPatients(patientsStore.getAll()); };
  useEffect(load, []);

  const showToast = msg => { setToast(msg); setTimeout(() => setToast(''), 2200); };
  const filtered = tasks.filter(t => filter === 'all' || t.status === filter);
  const counts   = { all:tasks.length, ...Object.fromEntries(Object.keys(STATUS).map(k=>[k, tasks.filter(t=>t.status===k).length])) };

  const handleAdd = e => {
    e.preventDefault();
    tasksStore.add(form); load(); setModal(false); setForm(emptyTask);
    showToast('Tarea creada');
  };

  const cycleStatus = (id, current) => {
    const order = ['pendiente','en_progreso','completado'];
    const next = order[(order.indexOf(current)+1)%order.length];
    tasksStore.update(id, { status:next }); load();
    showToast(STATUS[next].label);
  };

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">
        <div>
          <h2 className="text-xl font-serif text-stone-800 mb-0.5">Tareas y Ejercicios</h2>
          <p className="text-stone-400 text-sm">{tasks.length} tareas · {counts.pendiente} pendientes</p>
        </div>
        <button
          onClick={() => { setForm(emptyTask); setModal(true); }}
          className="flex items-center gap-2 bg-stone-900 hover:bg-stone-700 text-white text-xs font-bold tracking-widest uppercase px-5 py-2.5 rounded-xl transition-all"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15"/></svg>
          Nueva tarea
        </button>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-5 flex-wrap">
        {[{key:'all',label:'Todas'},{key:'pendiente',label:'Pendientes'},{key:'en_progreso',label:'En progreso'},{key:'completado',label:'Completadas'}].map(tab=>(
          <button key={tab.key} onClick={()=>setFilter(tab.key)}
            className={`px-4 py-2 rounded-xl text-xs font-medium transition-all border ${
              filter===tab.key
                ? 'bg-stone-900 text-white border-stone-900'
                : 'bg-white text-stone-400 border-stone-100 hover:text-stone-700'
            }`}
          >
            {tab.label} <span className="opacity-50">({counts[tab.key]||0})</span>
          </button>
        ))}
      </div>

      {/* Task list */}
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-stone-200 text-4xl mb-3">✓</p>
          <p className="text-stone-400 text-sm">No hay tareas en esta categoría.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-stone-100 divide-y divide-stone-50 overflow-hidden">
          {filtered.map(t => {
            const st = STATUS[t.status] || STATUS.pendiente;
            return (
              <div key={t.id} className="flex items-start gap-4 px-5 py-4 group hover:bg-stone-50/50 transition-all">
                {/* Status circle */}
                <button
                  onClick={() => cycleStatus(t.id, t.status)}
                  title="Cambiar estado"
                  className={`mt-0.5 w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all ${
                    t.status === 'completado'  ? 'bg-emerald-400 border-emerald-400' :
                    t.status === 'en_progreso' ? 'border-blue-400' : 'border-stone-200 hover:border-orange-400'
                  }`}
                >
                  {t.status === 'completado' && (
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5"/>
                    </svg>
                  )}
                </button>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-0.5">
                    <p className={`text-sm font-medium ${t.status==='completado' ? 'line-through text-stone-300' : 'text-stone-700'}`}>
                      {t.title}
                    </p>
                    <span className={`text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full border ${st.badge}`}>
                      {st.label}
                    </span>
                    {t.priority === 'alta' && (
                      <span className="text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full bg-red-50 text-red-400 border border-red-100">Alta</span>
                    )}
                  </div>
                  {t.description && <p className="text-stone-400 text-xs leading-relaxed mb-1.5 line-clamp-2">{t.description}</p>}
                  <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-stone-300">
                    {t.patientName && <span>👤 {t.patientName}</span>}
                    {t.type        && <span>📋 {t.type}</span>}
                    {t.dueDate     && <span>📅 {new Date(t.dueDate).toLocaleDateString('es-PE',{day:'2-digit',month:'short'})}</span>}
                  </div>
                </div>

                {/* Delete */}
                <button
                  onClick={() => { tasksStore.remove(t.id); load(); showToast('Eliminada'); }}
                  className="opacity-0 group-hover:opacity-100 text-stone-200 hover:text-red-400 transition-all flex-shrink-0 p-1"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"/>
                  </svg>
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal: Add */}
      {modal && (
        <Modal title="Nueva tarea" onClose={()=>setModal(false)}>
          <form onSubmit={handleAdd} className="space-y-4">
            <Field label="Título">
              <input required className={inputCls} placeholder="Ej: Diario de emociones (7 días)" value={form.title} onChange={e=>setForm(f=>({...f,title:e.target.value}))}/>
            </Field>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Tipo">
                <select className={inputCls} value={form.type} onChange={e=>setForm(f=>({...f,type:e.target.value}))}>
                  <option value="">Seleccionar...</option>
                  {TASK_TYPES.map(t=><option key={t}>{t}</option>)}
                </select>
              </Field>
              <Field label="Paciente">
                <select className={inputCls} value={form.patientId} onChange={e=>{
                  const p=patients.find(p=>p.id===e.target.value);
                  setForm(f=>({...f,patientId:e.target.value,patientName:p?.name||''}));
                }}>
                  <option value="">Seleccionar...</option>
                  {patients.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </Field>
              <Field label="Fecha límite">
                <input type="date" className={inputCls} value={form.dueDate} onChange={e=>setForm(f=>({...f,dueDate:e.target.value}))}/>
              </Field>
              <Field label="Prioridad">
                <select className={inputCls} value={form.priority} onChange={e=>setForm(f=>({...f,priority:e.target.value}))}>
                  <option value="normal">Normal</option>
                  <option value="alta">Alta</option>
                </select>
              </Field>
            </div>
            <Field label="Instrucciones">
              <textarea rows={4} className={inputCls} placeholder="Instrucciones para el paciente..." value={form.description} onChange={e=>setForm(f=>({...f,description:e.target.value}))}/>
            </Field>
            <div className="flex gap-3">
              <button type="submit" className="flex-1 bg-stone-900 hover:bg-stone-700 text-white font-bold text-xs tracking-widest uppercase py-3 rounded-xl transition-all">Crear tarea</button>
              <button type="button" onClick={()=>setModal(false)} className="px-5 border border-stone-200 text-stone-400 hover:text-stone-700 rounded-xl text-xs transition-all">Cancelar</button>
            </div>
          </form>
        </Modal>
      )}

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-stone-800 text-white text-xs px-5 py-2.5 rounded-full shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
