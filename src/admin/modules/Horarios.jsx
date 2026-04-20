import React, { useState, useEffect } from 'react';
import { scheduleStore } from '../hooks/useAdminStore';

const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const TIMES = ['08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00'];

function getWeekDates(offset = 0) {
  const today = new Date();
  const day = today.getDay();
  const monday = new Date(today);
  monday.setDate(today.getDate() - (day === 0 ? 6 : day - 1) + offset * 7);
  return Array.from({ length: 6 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
}

const fmt      = d => d.toISOString().split('T')[0];
const fmtShort = d => d.toLocaleDateString('es-PE', { day: '2-digit', month: 'short' });

export default function Horarios() {
  const [slots, setSlots]           = useState([]);
  const [weekOffset, setWeekOffset] = useState(0);
  const [toast, setToast]           = useState('');
  const weekDates = getWeekDates(weekOffset);

  useEffect(() => { setSlots(scheduleStore.get().slots || []); }, []);

  const showToast = msg => { setToast(msg); setTimeout(() => setToast(''), 2200); };

  const getSlot    = (date, time) => slots.find(s => s.date === fmt(date) && s.time === time);
  const activeCount = slots.filter(s => s.available).length;

  const toggleCell = (date, time) => {
    const existing = getSlot(date, time);
    if (existing) {
      const updated = scheduleStore.toggleSlot(existing.id);
      setSlots(updated.slots);
      showToast(existing.available ? 'Slot desactivado' : 'Slot activado');
    } else {
      scheduleStore.addSlot({ date: fmt(date), time });
      setSlots(scheduleStore.get().slots);
      showToast('Slot añadido');
    }
  };

  const removeSlot = (id, e) => {
    e.stopPropagation();
    const updated = scheduleStore.removeSlot(id);
    setSlots(updated.slots);
    showToast('Slot eliminado');
  };

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">
        <div>
          <h2 className="text-xl font-serif text-stone-800 mb-0.5">Horarios de Atención</h2>
          <p className="text-stone-400 text-sm">Haz clic en un slot para activarlo. Los slots verdes se muestran en el sitio.</p>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
          <span className="text-stone-500">{activeCount} activos en el sitio</span>
        </div>
      </div>

      {/* Week nav */}
      <div className="flex items-center gap-3 mb-5">
        <button onClick={() => setWeekOffset(o => o - 1)}
          className="w-8 h-8 rounded-lg bg-white border border-stone-200 text-stone-400 hover:text-stone-700 hover:border-stone-300 flex items-center justify-center transition-all">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5"/></svg>
        </button>
        <span className="text-stone-600 text-sm font-medium">
          {fmtShort(weekDates[0])} — {fmtShort(weekDates[5])}
        </span>
        <button onClick={() => setWeekOffset(o => o + 1)}
          className="w-8 h-8 rounded-lg bg-white border border-stone-200 text-stone-400 hover:text-stone-700 hover:border-stone-300 flex items-center justify-center transition-all">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5"/></svg>
        </button>
        {weekOffset !== 0 && (
          <button onClick={() => setWeekOffset(0)} className="text-xs text-orange-500 hover:text-orange-600 transition-colors">Hoy</button>
        )}
      </div>

      {/* Grid */}
      <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
        {/* Day headers */}
        <div className="grid grid-cols-7 border-b border-stone-100">
          <div className="py-3 text-center text-[10px] text-stone-300 font-bold uppercase tracking-widest">Hora</div>
          {weekDates.map((d, i) => {
            const isToday = fmt(d) === fmt(new Date());
            return (
              <div key={i} className={`py-3 text-center border-l border-stone-50 ${isToday ? 'bg-orange-50/60' : ''}`}>
                <p className={`text-[9px] font-bold tracking-widest uppercase ${isToday ? 'text-orange-500' : 'text-stone-300'}`}>
                  {DAYS[i]?.slice(0, 3)}
                </p>
                <p className={`text-base font-serif ${isToday ? 'text-orange-500' : 'text-stone-500'}`}>{d.getDate()}</p>
              </div>
            );
          })}
        </div>

        {/* Rows */}
        {TIMES.map(time => (
          <div key={time} className="grid grid-cols-7 border-b border-stone-50 last:border-0">
            <div className="flex items-center justify-center text-[10px] text-stone-300 font-medium py-2.5">{time}</div>
            {weekDates.map((date, di) => {
              const slot    = getSlot(date, time);
              const isPast  = date < new Date() && fmt(date) !== fmt(new Date());
              return (
                <button
                  key={di}
                  onClick={() => !isPast && toggleCell(date, time)}
                  disabled={isPast}
                  className={`relative border-l border-stone-50 py-2.5 text-center text-xs transition-all group
                    ${isPast ? 'opacity-25 cursor-not-allowed' : 'cursor-pointer'}
                    ${slot?.available
                      ? 'bg-emerald-50 hover:bg-emerald-100'
                      : slot
                        ? 'bg-stone-50 hover:bg-stone-100'
                        : 'hover:bg-orange-50/40'
                    }`}
                >
                  {slot?.available ? (
                    <span className="flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    </span>
                  ) : slot ? (
                    <span className="text-[9px] text-stone-300">—</span>
                  ) : (
                    <span className="text-[11px] text-stone-200 group-hover:text-orange-300 transition-colors">+</span>
                  )}
                  {slot && !isPast && (
                    <button
                      onClick={e => removeSlot(slot.id, e)}
                      className="absolute top-0.5 right-0.5 opacity-0 group-hover:opacity-100 w-3.5 h-3.5 flex items-center justify-center text-stone-300 hover:text-red-400 transition-all text-[10px] leading-none"
                    >×</button>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <p className="text-stone-300 text-xs mt-4 text-center">
        Los slots activos aparecen en tiempo real en el formulario de contacto del sitio.
      </p>

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-stone-800 text-white text-xs px-5 py-2.5 rounded-full shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
