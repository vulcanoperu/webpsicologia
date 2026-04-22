import React, { useState } from 'react';

export default function VideollamadaAdmin() {
  const [roomParam, setRoomParam] = useState('');
  const [generatedLink, setGeneratedLink] = useState('');
  const [copied, setCopied] = useState(false);

  const baseUrl = window.location.origin;

  const handleGenerate = (e) => {
    e.preventDefault();
    if (!roomParam.trim()) return;
    // Format room string: remove spaces, special chars
    const safeRoom = roomParam.trim().replace(/[^a-zA-Z0-9-]/g, '-').toLowerCase();
    const link = `${baseUrl}/sala/${safeRoom}`;
    setGeneratedLink(link);
    setCopied(false);
  };

  const handleCopy = () => {
    if (!generatedLink) return;
    navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-xl font-serif text-stone-800 mb-0.5">Consultorio Virtual</h2>
        <p className="text-stone-400 text-sm">Genera enlaces de videoconferencia seguros y compártelos con tus pacientes.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Generator Form */}
        <div className="bg-white rounded-2xl border border-stone-100 p-6 shadow-sm">
          <h3 className="text-sm font-medium text-stone-800 mb-4">Nueva Sesión</h3>
          
          <form onSubmit={handleGenerate} className="space-y-5">
            <div>
              <label className="block text-[10px] font-bold tracking-widest text-stone-400 uppercase mb-2">
                Nombre del paciente o sesión
              </label>
              <input
                type="text"
                required
                value={roomParam}
                onChange={(e) => setRoomParam(e.target.value)}
                placeholder="Ej. Maria Perez"
                className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3.5 text-stone-800 text-sm placeholder:text-stone-300 focus:outline-none focus:border-orange-400 focus:bg-white transition-all"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-stone-900 hover:bg-stone-700 text-white font-bold text-xs tracking-widest uppercase py-3.5 rounded-xl transition-all"
            >
              Generar Enlace Único
            </button>
          </form>

          {generatedLink && (
            <div className="mt-8 pt-6 border-t border-stone-100 animate-fade-in">
              <p className="text-[10px] font-bold tracking-widest text-green-500 uppercase mb-3">Enlace listo para enviar</p>
              
              <div className="flex items-center gap-2 mb-4">
                <input
                  type="text"
                  readOnly
                  value={generatedLink}
                  className="flex-1 bg-green-50 border border-green-100 rounded-lg px-3 py-2.5 text-green-800 text-xs truncate focus:outline-none"
                />
                <button
                  onClick={handleCopy}
                  className="bg-white border border-stone-200 hover:border-stone-300 text-stone-600 p-2.5 rounded-lg transition-all"
                  title="Copiar al portapapeles"
                >
                  {copied ? (
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" /></svg>
                  )}
                </button>
              </div>

              <a
                href={generatedLink}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-orange-50 hover:bg-orange-100 text-orange-600 font-bold text-xs tracking-widest uppercase py-3 rounded-lg transition-all"
              >
                Ingresar a la sala ahora
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
              </a>
            </div>
          )}
        </div>

        {/* Benefits/Info */}
        <div className="bg-[#FDFBF7] rounded-2xl border border-stone-100 p-6 lg:p-8">
          <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-500 mb-5">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
          </div>
          <h3 className="font-serif text-stone-800 text-lg mb-3">Seguridad y Privacidad</h3>
          <p className="text-stone-500 text-sm leading-relaxed mb-6">
            Este módulo crea salas virtuales efímeras que corren dentro de tu propia página web. No requieren que el paciente instale ninguna aplicación (como Zoom o Meet).
          </p>
          <ul className="space-y-3">
            {[
              'Salas encriptadas end-to-end',
              'El paciente solo hace un clic para entrar',
              'Completamente privado, sin límite de tiempo',
              'Funciona en celular y computadora'
            ].map((text, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-stone-600">
                <svg className="w-4 h-4 text-emerald-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
