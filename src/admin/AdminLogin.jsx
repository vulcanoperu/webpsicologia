import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authStore } from './hooks/useAdminStore';

const ADMIN_PASS = import.meta.env.VITE_ADMIN_PASS || 'claudia2025';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setTimeout(() => {
      if (password === ADMIN_PASS) {
        authStore.login();
        navigate('/admin/dashboard');
      } else {
        setError('Contraseña incorrecta.');
        setLoading(false);
      }
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#F7F6F3] flex items-center justify-center px-4">

      <div className="w-full max-w-sm">
        {/* Brand */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-orange-50 border border-orange-100 mb-5">
            <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
          </div>
          <h1 className="text-stone-800 font-serif text-2xl mb-1">Panel Profesional</h1>
          <p className="text-stone-400 text-xs tracking-widest uppercase">Claudia Ochoa</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl p-8 border border-stone-100 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[10px] font-bold tracking-widest text-stone-400 uppercase mb-2">
                Contraseña
              </label>
              <input
                type="password"
                value={password}
                onChange={e => { setPassword(e.target.value); setError(''); }}
                placeholder="••••••••••"
                autoFocus
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3.5 text-stone-800 text-sm placeholder:text-stone-300 focus:outline-none focus:border-orange-400 focus:bg-white transition-all"
              />
            </div>

            {error && (
              <p className="text-red-400 text-xs text-center">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading || !password}
              className="w-full bg-stone-900 hover:bg-stone-700 disabled:opacity-30 disabled:cursor-not-allowed text-white font-bold text-xs tracking-widest uppercase py-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
            >
              {loading ? (
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
              ) : 'Ingresar'}
            </button>
          </form>
        </div>

        <p className="text-center text-stone-300 text-xs mt-6">Acceso exclusivo para la profesional</p>
      </div>
    </div>
  );
}
