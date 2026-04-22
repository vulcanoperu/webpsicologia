import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { authStore } from './hooks/useAdminStore';

import AdminLogin from './AdminLogin';
import AdminLayout from './AdminLayout';
import AdminDashboard from './AdminDashboard';
import Horarios from './modules/Horarios';
import Pacientes from './modules/Pacientes';
import Tareas from './modules/Tareas';
import VideollamadaAdmin from './modules/VideollamadaAdmin';

// Guard: redirects to login if not authenticated
function RequireAuth({ children }) {
  return authStore.isAuthenticated() ? children : <Navigate to="/admin/login" replace />;
}

export default function AdminRouter() {
  return (
    <Routes>
      <Route path="login" element={<AdminLogin />} />

      <Route
        path="*"
        element={
          <RequireAuth>
            <AdminLayout />
          </RequireAuth>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="horarios"  element={<Horarios />} />
        <Route path="pacientes" element={<Pacientes />} />
        <Route path="tareas"    element={<Tareas />} />
        <Route path="videollamada" element={<VideollamadaAdmin />} />
      </Route>
    </Routes>
  );
}
