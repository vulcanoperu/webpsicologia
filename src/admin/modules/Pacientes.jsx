import React, { useState, useEffect } from 'react';
import { patientsStore } from '../hooks/useAdminStore';

const SERVICES = ['PNL','Terapia Holística','Coaching de Vida','Sanación de Linaje','Inteligencia Emocional','Reprogramación de Abundancia'];
const emptyPatient = { name:'', email:'', phone:'', birthDate:'', service:'', diagnosis:'', treatment:'' };

const inputCls = 'w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-stone-800 text-sm placeholder:text-stone-300 focus:outline-none focus:border-orange-400 focus:bg-white transition-all';

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-[10px] font-bold tracking-widest text-stone-400 uppercase mb-1.5">{label}</label>
      {children}
    </div>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/20 backdrop-blur-sm">
      <div className="bg-white rounded-2xl border border-stone-100 shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100">
          <h3 className="text-stone-800 font-medium text-sm">{title}</h3>
          <button onClick={onClose} className="text-stone-300 hover:text-stone-600 transition-colors text-xl leading-none">×</button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

export default function Pacientes() {
  const [patients, setPatients]     = useState([]);
  const [search, setSearch]         = useState('');
  const [modal, setModal]           = useState(null);
  const [form, setForm]             = useState(emptyPatient);
  const [selected, setSelected]     = useState(null);
  const [sessionForm, setSessionForm] = useState({ notes:'', duration:60, service:'' });
  const [toast, setToast]           = useState('');

  const load = () => setPatients(patientsStore.getAll());
  useEffect(load, []);

  const showToast = msg => { setToast(msg); setTimeout(() => setToast(''), 2200); };
  const filtered  = patients.filter(p =>
    p.name?.toLowerCase().includes(search.toLowerCase()) ||
    p.email?.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = e => {
    e.preventDefault();
    patientsStore.add(form);
    load(); setModal(null); setForm(emptyPatient);
    showToast('Paciente registrado');
  };

  const handleAddSession = e => {
    e.preventDefault();
    patientsStore.addSession(selected.id, sessionForm);
    load();
    setSelected(patientsStore.getById(selected.id));
    setModal('view');
    setSessionForm({ notes:'', duration:60, service:'' });
    showToast('Sesión registrada');
  };

  const handleDelete = id => {
    if (!confirm('¿Eliminar este paciente y su historial?')) return;
    patientsStore.remove(id); load(); setModal(null);
    showToast('Paciente eliminado');
  };

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">
        <div>
          <h2 className="text-xl font-serif text-stone-800 mb-0.5">Historial Clínico</h2>
          <p className="text-stone-400 text-sm">{patients.length} pacientes registrados</p>
        </div>
        <button
          onClick={() => { setForm(emptyPatient); setModal('add'); }}
          className="flex items-center gap-2 bg-stone-900 hover:bg-stone-700 text-white text-xs font-bold tracking-widest uppercase px-5 py-2.5 rounded-xl transition-all"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15"/></svg>
          Nuevo paciente
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-300" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"/>
        </svg>
        <input
          type="text" placeholder="Buscar paciente..." value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full bg-white border border-stone-100 rounded-xl pl-11 pr-4 py-3 text-stone-700 text-sm placeholder:text-stone-300 focus:outline-none focus:border-orange-300 transition-all"
        />
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-stone-200 text-4xl mb-3">👤</p>
          <p className="text-stone-400 text-sm">{search ? 'Sin resultados.' : 'Aún no hay pacientes.'}</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-stone-100 divide-y divide-stone-50 overflow-hidden">
          {filtered.map(p => (
            <button key={p.id} onClick={() => { setSelected(p); setModal('view'); }}
              className="w-full flex items-center gap-4 px-5 py-4 hover:bg-stone-50 transition-all text-left group">
              <div className="w-9 h-9 rounded-full bg-orange-50 flex items-center justify-center text-orange-500 text-sm font-bold flex-shrink-0">
                {p.name?.charAt(0)?.toUpperCase() || '?'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-stone-700 text-sm font-medium">{p.name}</p>
                <p className="text-stone-300 text-xs truncate">{p.email} {p.service && `· ${p.service}`}</p>
              </div>
              <span className="text-stone-300 text-xs hidden sm:block">{p.sessions?.length || 0} ses.</span>
              <svg className="w-4 h-4 text-stone-200 group-hover:text-stone-400 transition-colors flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5"/>
              </svg>
            </button>
          ))}
        </div>
      )}

      {/* ── Modal: Add ── */}
      {modal === 'add' && (
        <Modal title="Nuevo paciente" onClose={() => setModal(null)}>
          <form onSubmit={handleAdd} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Nombre"><input required className={inputCls} placeholder="Nombre Apellido" value={form.name} onChange={e => setForm(f=>({...f,name:e.target.value}))}/></Field>
              <Field label="Nacimiento"><input type="date" className={inputCls} value={form.birthDate} onChange={e => setForm(f=>({...f,birthDate:e.target.value}))}/></Field>
              <Field label="Email"><input type="email" className={inputCls} placeholder="email@ejemplo.com" value={form.email} onChange={e => setForm(f=>({...f,email:e.target.value}))}/></Field>
              <Field label="Teléfono"><input className={inputCls} placeholder="+51 999 999 999" value={form.phone} onChange={e => setForm(f=>({...f,phone:e.target.value}))}/></Field>
              <Field label="Servicio">
                <select className={inputCls} value={form.service} onChange={e => setForm(f=>({...f,service:e.target.value}))}>
                  <option value="">Seleccionar...</option>
                  {SERVICES.map(s=><option key={s}>{s}</option>)}
                </select>
              </Field>
            </div>
            <Field label="Diagnóstico / Motivo"><textarea rows={3} className={inputCls} placeholder="Descripción del caso..." value={form.diagnosis} onChange={e => setForm(f=>({...f,diagnosis:e.target.value}))}/></Field>
            <Field label="Plan de tratamiento"><textarea rows={3} className={inputCls} placeholder="Herramientas, objetivos..." value={form.treatment} onChange={e => setForm(f=>({...f,treatment:e.target.value}))}/></Field>
            <div className="flex gap-3 pt-2">
              <button type="submit" className="flex-1 bg-stone-900 hover:bg-stone-700 text-white font-bold text-xs tracking-widest uppercase py-3 rounded-xl transition-all">Registrar</button>
              <button type="button" onClick={()=>setModal(null)} className="px-5 border border-stone-200 text-stone-400 hover:text-stone-700 rounded-xl text-xs transition-all">Cancelar</button>
            </div>
          </form>
        </Modal>
      )}

      {/* ── Modal: View ── */}
      {modal === 'view' && selected && (
        <Modal title={selected.name} onClose={()=>setModal(null)}>
          <div className="space-y-5">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[{l:'Email',v:selected.email},{l:'Teléfono',v:selected.phone},{l:'Servicio',v:selected.service},{l:'Sesiones',v:selected.sessions?.length||0},{l:'Nacimiento',v:selected.birthDate}]
                .filter(i=>i.v)
                .map(item=>(
                  <div key={item.l} className="bg-stone-50 rounded-xl px-4 py-3">
                    <p className="text-[9px] text-stone-400 uppercase tracking-widest mb-1">{item.l}</p>
                    <p className="text-stone-700 text-sm">{item.v}</p>
                  </div>
                ))}
            </div>
            {selected.diagnosis && <div><p className="text-[10px] text-stone-400 uppercase tracking-widest mb-2">Diagnóstico</p><p className="text-stone-600 text-sm bg-stone-50 rounded-xl px-4 py-3 leading-relaxed">{selected.diagnosis}</p></div>}
            {selected.treatment  && <div><p className="text-[10px] text-stone-400 uppercase tracking-widest mb-2">Tratamiento</p><p className="text-stone-600 text-sm bg-stone-50 rounded-xl px-4 py-3 leading-relaxed">{selected.treatment}</p></div>}

            {/* Sessions */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <p className="text-[10px] text-stone-400 uppercase tracking-widest">Sesiones ({selected.sessions?.length||0})</p>
                <button onClick={()=>setModal('session')} className="text-orange-500 text-xs hover:text-orange-600 transition-colors">+ Agregar</button>
              </div>
              {(selected.sessions||[]).length === 0 ? (
                <p className="text-stone-300 text-xs text-center py-5">Sin sesiones aún.</p>
              ) : (
                <div className="space-y-2 max-h-52 overflow-y-auto">
                  {[...selected.sessions].reverse().map(s=>(
                    <div key={s.id} className="bg-stone-50 rounded-xl px-4 py-3 border-l-2 border-orange-200">
                      <p className="text-stone-400 text-[10px] mb-1">{new Date(s.date).toLocaleDateString('es-PE',{day:'2-digit',month:'long',year:'numeric'})} {s.duration && `· ${s.duration} min`}</p>
                      <p className="text-stone-600 text-sm leading-relaxed">{s.notes}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-2 border-t border-stone-100">
              <button onClick={()=>handleDelete(selected.id)} className="text-red-400 hover:text-red-500 text-xs border border-red-100 hover:border-red-200 px-4 py-2 rounded-xl transition-all">
                Eliminar paciente
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* ── Modal: Session ── */}
      {modal === 'session' && selected && (
        <Modal title={`Nueva sesión — ${selected.name}`} onClose={()=>setModal('view')}>
          <form onSubmit={handleAddSession} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Duración (min)"><input type="number" className={inputCls} value={sessionForm.duration} onChange={e=>setSessionForm(f=>({...f,duration:e.target.value}))} min={15} max={180}/></Field>
              <Field label="Servicio">
                <select className={inputCls} value={sessionForm.service} onChange={e=>setSessionForm(f=>({...f,service:e.target.value}))}>
                  <option value="">Seleccionar...</option>
                  {SERVICES.map(s=><option key={s}>{s}</option>)}
                </select>
              </Field>
            </div>
            <Field label="Notas de sesión"><textarea required rows={5} className={inputCls} placeholder="Avances, técnicas usadas, observaciones..." value={sessionForm.notes} onChange={e=>setSessionForm(f=>({...f,notes:e.target.value}))}/></Field>
            <div className="flex gap-3">
              <button type="submit" className="flex-1 bg-stone-900 hover:bg-stone-700 text-white font-bold text-xs tracking-widest uppercase py-3 rounded-xl transition-all">Guardar sesión</button>
              <button type="button" onClick={()=>setModal('view')} className="px-5 border border-stone-200 text-stone-400 hover:text-stone-700 rounded-xl text-xs transition-all">Cancelar</button>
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
