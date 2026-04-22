import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { JitsiMeeting } from '@jitsi/react-sdk';

export default function SalaVirtual() {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const [hasError, setHasError] = useState(false);

  // Use a fallback room name if none provided
  const roomName = roomId ? `ClaudiaOchoa-${roomId}` : 'ClaudiaOchoa-SalaGeneral';

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col font-sans">
      {/* Custom Header for the virtual room */}
      <header className="h-16 px-6 border-b border-white/10 flex items-center justify-between flex-shrink-0 bg-[#0F0E0D]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
            </svg>
          </div>
          <div>
            <h1 className="text-white text-sm font-medium">Consultorio Virtual</h1>
            <p className="text-stone-400 text-xs">Claudia Ochoa · Sesión Privada</p>
          </div>
        </div>
        <button
          onClick={() => navigate('/')}
          className="text-stone-400 hover:text-white transition-colors text-sm"
        >
          Abandonar Sala
        </button>
      </header>

      {/* Video Container */}
      <main className="w-full block" style={{ height: 'calc(100vh - 64px)' }}>
        {hasError ? (
          <div className="flex flex-col items-center justify-center text-center p-6 h-full">
            <p className="text-red-400 mb-2">Hubo un error al cargar la sala de video.</p>
            <button onClick={() => window.location.reload()} className="text-white underline">Reintentar</button>
          </div>
        ) : (
          <div className="w-full h-full relative">
            <JitsiMeeting
              domain="meet.jit.si"
              roomName={roomName}
              configOverwrite={{
                startWithAudioMuted: false,
                startWithVideoMuted: false,
                disableModeratorIndicator: true,
                prejoinPageEnabled: true,
                hideConferenceTimer: true,
                disableDeepLinking: true,
              }}
              interfaceConfigOverwrite={{
                DISABLE_JOIN_LEAVE_NOTIFICATIONS: true,
                HIDE_INVITE_MORE_HEADER: true,
              }}
              userInfo={{
                displayName: 'Invitado'
              }}
              onReadyToClose={() => {
                navigate('/');
              }}
              getIFrameRef={(iframeRef) => {
                iframeRef.style.height = '100%';
                iframeRef.style.width = '100%';
                iframeRef.style.border = 'none';
              }}
            />
          </div>
        )}
      </main>
    </div>
  );
}
