import React from 'react';

export const DocumentationView: React.FC = () => {
  return (
    <main
      id="documentation-canvas"
      className="max-w-[1000px] mx-auto px-4 md:px-8 py-6 font-sans min-h-screen"
    >
      <div className="mb-8 pb-4 border-b border-white/10">
        <div className="text-[10px] font-mono font-bold text-[#FF4D00] uppercase tracking-[0.25em] mb-1">
          ENGINEERING KNOWLEDGE BASE
        </div>
        <h1 className="text-[28px] md:text-[34px] font-serif italic text-white tracking-tight">TaskFlow Architecture & Docs</h1>
        <p className="text-[12px] text-white/50 font-mono uppercase tracking-wider mt-1">
          Technical specifications, system design guidelines, and keyboard shortcuts.
        </p>
      </div>

      <div className="space-y-6">
        {/* Section 1: Keyboard Shortcuts */}
        <section className="bg-[#111111] border border-white/10 p-6">
          <div className="text-[9px] font-mono font-bold text-[#FF4D00] uppercase tracking-[0.25em] mb-4">
            KEYBOARD SHORTCUTS
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
            <div className="flex justify-between items-center p-3 bg-white/[0.02] border border-white/10">
              <span className="text-white/70">Command Palette & Search</span>
              <kbd className="font-mono text-[10px] bg-white/10 px-2 py-1 border border-white/20 text-white font-bold">
                ⌘ + K / Ctrl + K
              </kbd>
            </div>
            <div className="flex justify-between items-center p-3 bg-white/[0.02] border border-white/10">
              <span className="text-white/70">Close Modal / Esc</span>
              <kbd className="font-mono text-[10px] bg-white/10 px-2 py-1 border border-white/20 text-white font-bold">
                ESC
              </kbd>
            </div>
          </div>
        </section>

        {/* Section 2: WebSocket Connection Specs */}
        <section className="bg-[#111111] border border-white/10 p-6">
          <div className="text-[9px] font-mono font-bold text-[#FF4D00] uppercase tracking-[0.25em] mb-2">
            REAL-TIME STREAMING ARCHITECTURE
          </div>
          <p className="text-[13px] text-white/70 mb-4 leading-relaxed">
            TaskFlow synchronizes state using a bi-directional streaming channel over secure
            WebSockets (<code className="text-[#FF4D00] font-mono text-[12px]">wss://gateway.taskflow.internal/events</code>).
          </p>
          <div className="bg-[#090909] border border-white/10 p-4 font-mono text-[12px] text-white/90 overflow-x-auto">
            <pre>
              <code>{`// Client Connection Initialization
const socket = new WebSocket('wss://gateway.taskflow.internal/v1/stream');
socket.onmessage = (event) => {
  const payload = JSON.parse(event.data);
  switch (payload.type) {
    case 'TASK_UPDATED':
      dispatch(updateTask(payload.data));
      break;
    case 'PR_MERGED':
      dispatch(recordActivity(payload.data));
      break;
  }
};`}</code>
            </pre>
          </div>
        </section>
      </div>
    </main>
  );
};

