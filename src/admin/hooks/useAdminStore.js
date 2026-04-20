/**
 * useAdminStore — localStorage persistence layer
 * Keys: psico_schedule | psico_patients | psico_tasks | psico_auth
 */

// ── Helpers ────────────────────────────────────────────────
const get = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
};
const set = (key, value) => localStorage.setItem(key, JSON.stringify(value));
const uid = () => Math.random().toString(36).slice(2, 10);

// ──────────────────────────────────────────────────────────
// AUTH
// ──────────────────────────────────────────────────────────
export const authStore = {
  isAuthenticated: () => get('psico_auth', false),
  login: () => set('psico_auth', true),
  logout: () => localStorage.removeItem('psico_auth'),
};

// ──────────────────────────────────────────────────────────
// SCHEDULE
// ──────────────────────────────────────────────────────────
const SCHEDULE_DEFAULTS = {
  workingDays: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'],
  slots: [], // { id, date (YYYY-MM-DD), time (HH:MM), available, label }
};

export const scheduleStore = {
  get: () => get('psico_schedule', SCHEDULE_DEFAULTS),
  save: (data) => set('psico_schedule', data),

  addSlot: (slot) => {
    const store = scheduleStore.get();
    store.slots.push({ id: uid(), available: true, ...slot });
    scheduleStore.save(store);
  },

  toggleSlot: (id) => {
    const store = scheduleStore.get();
    store.slots = store.slots.map(s => s.id === id ? { ...s, available: !s.available } : s);
    scheduleStore.save(store);
    return store;
  },

  removeSlot: (id) => {
    const store = scheduleStore.get();
    store.slots = store.slots.filter(s => s.id !== id);
    scheduleStore.save(store);
    return store;
  },
};

// ──────────────────────────────────────────────────────────
// PATIENTS
// ──────────────────────────────────────────────────────────
const PATIENTS_DEFAULTS = { patients: [] };

export const patientsStore = {
  get: () => get('psico_patients', PATIENTS_DEFAULTS),
  save: (data) => set('psico_patients', data),

  getAll: () => patientsStore.get().patients,

  getById: (id) => patientsStore.get().patients.find(p => p.id === id),

  add: (patient) => {
    const store = patientsStore.get();
    const newPatient = {
      id: uid(),
      createdAt: new Date().toISOString(),
      sessions: [],
      ...patient,
    };
    store.patients.push(newPatient);
    patientsStore.save(store);
    return newPatient;
  },

  update: (id, updates) => {
    const store = patientsStore.get();
    store.patients = store.patients.map(p => p.id === id ? { ...p, ...updates } : p);
    patientsStore.save(store);
  },

  remove: (id) => {
    const store = patientsStore.get();
    store.patients = store.patients.filter(p => p.id !== id);
    patientsStore.save(store);
  },

  addSession: (patientId, session) => {
    const store = patientsStore.get();
    store.patients = store.patients.map(p => {
      if (p.id !== patientId) return p;
      return {
        ...p,
        sessions: [...(p.sessions || []), { id: uid(), date: new Date().toISOString(), ...session }],
      };
    });
    patientsStore.save(store);
  },
};

// ──────────────────────────────────────────────────────────
// TASKS
// ──────────────────────────────────────────────────────────
const TASKS_DEFAULTS = { tasks: [] };

export const tasksStore = {
  get: () => get('psico_tasks', TASKS_DEFAULTS),
  save: (data) => set('psico_tasks', data),

  getAll: () => tasksStore.get().tasks,

  add: (task) => {
    const store = tasksStore.get();
    const newTask = {
      id: uid(),
      createdAt: new Date().toISOString(),
      status: 'pendiente',
      ...task,
    };
    store.tasks.push(newTask);
    tasksStore.save(store);
    return newTask;
  },

  update: (id, updates) => {
    const store = tasksStore.get();
    store.tasks = store.tasks.map(t => t.id === id ? { ...t, ...updates } : t);
    tasksStore.save(store);
  },

  remove: (id) => {
    const store = tasksStore.get();
    store.tasks = store.tasks.filter(t => t.id !== id);
    tasksStore.save(store);
  },
};
