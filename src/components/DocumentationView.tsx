import React, { useState } from 'react';

export const DocumentationView: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'readme' | 'ui-showcase' | 'quickstart' | 'api-reference' | 'shortcuts' | 'architecture'>('readme');
  const [selectedScreenPreview, setSelectedScreenPreview] = useState<'dashboard' | 'docs' | 'backlog' | 'task-detail'>('dashboard');
  const [selectedPkgManager, setSelectedPkgManager] = useState<'npm' | 'bun' | 'pnpm' | 'yarn'>('npm');
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  const [apiEndpointSelected, setApiEndpointSelected] = useState<string>('listDocs');
  const [apiSimulatorOutput, setApiSimulatorOutput] = useState<string | null>(null);
  const [isSimulatingApi, setIsSimulatingApi] = useState(false);
  const [shortcutFilter, setShortcutFilter] = useState('');

  const handleCopyCode = (code: string, label: string) => {
    navigator.clipboard.writeText(code);
    setCopiedSection(label);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const handleSimulateApiCall = () => {
    setIsSimulatingApi(true);
    setApiSimulatorOutput(null);
    setTimeout(() => {
      setIsSimulatingApi(false);
      switch (apiEndpointSelected) {
        case 'listDocs':
          setApiSimulatorOutput(JSON.stringify({
            status: 200,
            statusText: 'OK',
            source: 'Google Drive API v3',
            files: [
              {
                id: '1aBcD_9981-RFC104-Event-Stream',
                name: 'RFC-104: Distributed Event Streaming Architecture',
                mimeType: 'application/vnd.google-apps.document',
                modifiedTime: new Date().toISOString(),
                owners: [{ displayName: 'Alex Chen', email: 'alex.chen@taskflow.internal' }]
              },
              {
                id: '2xYzA_4412-Sprint-42-Retro',
                name: 'Sprint 42: Retrospective & Core Engine Latency Analysis',
                mimeType: 'application/vnd.google-apps.document',
                modifiedTime: new Date(Date.now() - 86400000).toISOString(),
                owners: [{ displayName: 'Sarah Chen', email: 'sarah.chen@taskflow.internal' }]
              }
            ]
          }, null, 2));
          break;
        case 'getDoc':
          setApiSimulatorOutput(JSON.stringify({
            status: 200,
            documentId: '1aBcD_9981-RFC104-Event-Stream',
            title: 'RFC-104: Distributed Event Streaming Architecture',
            revisionId: 'rev_9918231',
            body: {
              contentLength: 4280,
              paragraphsCount: 28,
              lastModifiedBy: 'alex.chen@taskflow.internal'
            }
          }, null, 2));
          break;
        case 'createDoc':
          setApiSimulatorOutput(JSON.stringify({
            status: 201,
            statusText: 'Created',
            documentId: `doc_${Date.now()}`,
            title: 'RFC-309: Query Cache Invalidation Spec',
            webViewLink: 'https://docs.google.com/document/d/doc_generated_spec/edit',
            scopesGranted: ['documents', 'drive.file']
          }, null, 2));
          break;
      }
    }, 600);
  };

  const packageCommands: Record<string, { install: string; dev: string; build: string; test: string }> = {
    npm: {
      install: 'npm install',
      dev: 'npm run dev',
      build: 'npm run build',
      test: 'npm run lint',
    },
    bun: {
      install: 'bun install',
      dev: 'bun run dev',
      build: 'bun run build',
      test: 'bun run lint',
    },
    pnpm: {
      install: 'pnpm install',
      dev: 'pnpm dev',
      build: 'pnpm build',
      test: 'pnpm lint',
    },
    yarn: {
      install: 'yarn install',
      dev: 'yarn dev',
      build: 'yarn build',
      test: 'yarn lint',
    },
  };

  const shortcutsList = [
    { key: '⌘ + K / Ctrl + K', action: 'Open Command Palette & Global Search', scope: 'Universal', category: 'Navigation' },
    { key: 'C', action: 'Create New Task / Rapid Issue Dispatch', scope: 'Global', category: 'Creation' },
    { key: 'ESC', action: 'Close Active Modal / Dismiss Overlay', scope: 'Overlay', category: 'General' },
    { key: '1', action: 'Switch to Dashboard Canvas', scope: 'Global', category: 'Navigation' },
    { key: '2', action: 'Switch to Backlog & Issue Tracker', scope: 'Global', category: 'Navigation' },
    { key: '3', action: 'Switch to Google Docs Architecture Hub', scope: 'Global', category: 'Navigation' },
    { key: '4', action: 'Switch to My Work Focus View', scope: 'Global', category: 'Navigation' },
    { key: '5', action: 'Switch to Real-Time Activity Stream', scope: 'Global', category: 'Navigation' },
    { key: '⌘ + Shift + P', action: 'Run Node Health Check / Pulse Audit', scope: 'Dashboard', category: 'Diagnostics' },
  ];

  const filteredShortcuts = shortcutsList.filter(
    (s) =>
      s.action.toLowerCase().includes(shortcutFilter.toLowerCase()) ||
      s.key.toLowerCase().includes(shortcutFilter.toLowerCase()) ||
      s.category.toLowerCase().includes(shortcutFilter.toLowerCase())
  );

  return (
    <main
      id="documentation-canvas"
      className="max-w-[1400px] mx-auto px-4 md:px-8 py-6 font-sans min-h-screen animate-fade-in"
    >
      {/* Header Banner */}
      <div className="mb-6 pb-4 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 bg-[#FF4D00]" />
            <span className="text-[10px] font-mono font-bold text-[#FF4D00] uppercase tracking-[0.25em]">
              GITHUB INDUSTRY STANDARD SPECIFICATIONS
            </span>
          </div>
          <h1 className="text-[28px] md:text-[34px] font-serif italic text-white tracking-tight">
            Documentation & Interactive README
          </h1>
          <p className="text-[12px] text-white/50 font-mono uppercase tracking-wider mt-1">
            Full codebase topology, API contracts, interactive setup simulator, and keyboard maps.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            id="btn-copy-full-readme"
            onClick={() => handleCopyCode(
              `# ⚡ TaskFlow — High-Density Engineering Dashboard & Architecture Hub\n\nBuilt with React 19, TypeScript, and Tailwind CSS v4.\n\nQuick Start:\n1. git clone https://github.com/your-org/taskflow.git\n2. npm install\n3. npm run dev`,
              'full-readme'
            )}
            className="px-3.5 py-2 bg-white/5 border border-white/20 hover:border-[#FF4D00] text-white text-[10px] font-mono uppercase tracking-wider transition-colors cursor-pointer interactive-btn flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[14px]">
              {copiedSection === 'full-readme' ? 'check' : 'content_copy'}
            </span>
            <span>{copiedSection === 'full-readme' ? 'Copied README!' : 'Copy README.md'}</span>
          </button>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex flex-wrap gap-2 mb-6 border-b border-white/10 pb-3">
        {[
          { id: 'readme', label: '📄 Interactive README.md', badge: 'Standard' },
          { id: 'ui-showcase', label: '📸 UI & Layout Showcase', badge: 'Wireframes & Screens' },
          { id: 'quickstart', label: '⚡ Interactive CLI & Setup', badge: 'Simulator' },
          { id: 'api-reference', label: '🌐 Workspace & REST APIs', badge: 'Live Test' },
          { id: 'architecture', label: '📐 Topology & Data Flow', badge: 'Spec' },
          { id: 'shortcuts', label: '⌨️ Shortcuts Matrix', badge: `${shortcutsList.length} Keys` },
        ].map((tab) => {
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`px-3.5 py-2 text-[11px] font-mono font-bold uppercase tracking-wider transition-all duration-150 border cursor-pointer flex items-center gap-2 interactive-btn ${
                isActive
                  ? 'bg-white text-black border-white shadow-md'
                  : 'bg-white/5 text-white/60 border-white/10 hover:border-white/30 hover:text-white'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[9px] px-1.5 py-0.2 rounded-sm ${
                  isActive ? 'bg-black/10 text-black font-semibold' : 'bg-white/10 text-white/50'
                }`}
              >
                {tab.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: INTERACTIVE README.MD */}
      {activeSubTab === 'readme' && (
        <div className="space-y-6 animate-fade-in">
          {/* GitHub Header Hero Card */}
          <div className="bg-[#111111] border border-white/10 p-6 md:p-8 rounded-sm interactive-hover-card">
            {/* Badges Ribbon */}
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="inline-flex items-center px-2.5 py-1 text-[10px] font-mono font-bold bg-[#61DAFB]/15 text-[#61DAFB] border border-[#61DAFB]/30">
                React 19.0
              </span>
              <span className="inline-flex items-center px-2.5 py-1 text-[10px] font-mono font-bold bg-[#3178C6]/15 text-[#3178C6] border border-[#3178C6]/30">
                TypeScript 5.8
              </span>
              <span className="inline-flex items-center px-2.5 py-1 text-[10px] font-mono font-bold bg-[#646CFF]/15 text-[#646CFF] border border-[#646CFF]/30">
                Vite 6.2
              </span>
              <span className="inline-flex items-center px-2.5 py-1 text-[10px] font-mono font-bold bg-[#06B6D4]/15 text-[#06B6D4] border border-[#06B6D4]/30">
                Tailwind CSS v4
              </span>
              <span className="inline-flex items-center px-2.5 py-1 text-[10px] font-mono font-bold bg-[#4285F4]/15 text-[#4285F4] border border-[#4285F4]/30">
                Google Workspace Docs API
              </span>
              <span className="inline-flex items-center px-2.5 py-1 text-[10px] font-mono font-bold bg-[#FF4D00]/15 text-[#FF4D00] border border-[#FF4D00]/30">
                MIT Licensed
              </span>
            </div>

            <h2 className="text-[24px] md:text-[30px] font-serif italic text-white mb-2">
              TaskFlow — High-Density Engineering Dashboard & Architecture Hub
            </h2>
            <p className="text-[13px] text-white/70 font-sans leading-relaxed max-w-3xl mb-6">
              A tactile, high-throughput developer workspace designed for engineering teams that demand real-time telemetry, zero-latency backlog triage, and immediate access to live Google Workspace architectural specifications.
            </p>

            {/* Quick Feature Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-white/10">
              <div className="p-3.5 bg-white/[0.02] border border-white/5">
                <div className="flex items-center gap-2 text-[#FF4D00] text-[11px] font-mono font-bold mb-1">
                  <span className="material-symbols-outlined text-[16px]">speed</span>
                  <span>ZERO-LATENCY TELEMETRY</span>
                </div>
                <p className="text-[11px] text-white/60">
                  Live calculative sliders, capacity burn-down charts, and node diagnostics.
                </p>
              </div>

              <div className="p-3.5 bg-white/[0.02] border border-white/5">
                <div className="flex items-center gap-2 text-[#4285F4] text-[11px] font-mono font-bold mb-1">
                  <span className="material-symbols-outlined text-[16px]">article</span>
                  <span>GOOGLE DOCS RFC HUB</span>
                </div>
                <p className="text-[11px] text-white/60">
                  Bi-directional sync with Google Docs API v1 & Drive API v3 with OAuth security.
                </p>
              </div>

              <div className="p-3.5 bg-white/[0.02] border border-white/5">
                <div className="flex items-center gap-2 text-emerald-400 text-[11px] font-mono font-bold mb-1">
                  <span className="material-symbols-outlined text-[16px]">keyboard</span>
                  <span>TACTILE WORKFLOW</span>
                </div>
                <p className="text-[11px] text-white/60">
                  Universal ⌘+K command palette, quick task dispatch, and status transition machines.
                </p>
              </div>
            </div>
          </div>

          {/* Core Modules Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#111111] border border-white/10 p-6">
              <div className="text-[9px] font-mono font-bold text-[#FF4D00] uppercase tracking-[0.25em] mb-3">
                TECH STACK ARCHITECTURE
              </div>
              <div className="space-y-2.5">
                {[
                  { name: 'React 19 & React DOM', role: 'UI Framework', badge: 'v19.0.1' },
                  { name: 'TypeScript', role: 'Static Typing & Interfaces', badge: 'v5.8.2' },
                  { name: 'Vite 6 & esbuild', role: 'Build Engine & HMR', badge: 'v6.2.3' },
                  { name: 'Tailwind CSS v4', role: 'JIT Styling Layer', badge: 'v4.1.14' },
                  { name: 'Google Workspace Docs API', role: 'Technical RFC Synchronizer', badge: 'v1' },
                  { name: 'Google Drive API', role: 'Directory Search & Indexing', badge: 'v3' },
                  { name: 'Firebase Identity', role: 'OAuth 2.0 Auth Client', badge: 'v12.18' },
                ].map((item) => (
                  <div key={item.name} className="flex items-center justify-between p-2.5 bg-white/[0.02] border border-white/5 text-[12px]">
                    <div>
                      <div className="font-semibold text-white">{item.name}</div>
                      <div className="text-[10px] text-white/40 font-mono">{item.role}</div>
                    </div>
                    <span className="font-mono text-[10px] px-2 py-0.5 bg-white/10 text-white/80 border border-white/15">
                      {item.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#111111] border border-white/10 p-6 flex flex-col justify-between">
              <div>
                <div className="text-[9px] font-mono font-bold text-[#FF4D00] uppercase tracking-[0.25em] mb-3">
                  DIRECTORY HIERARCHY
                </div>
                <div className="bg-[#090909] border border-white/10 p-3.5 font-mono text-[11px] text-white/80 overflow-x-auto leading-relaxed">
                  <pre>{`taskflow/
├── README.md               # GitHub industry spec
├── package.json            # Dependencies & build scripts
├── metadata.json           # Permissions & AI Studio capabilities
└── src/
    ├── types.ts            # Data models & interfaces
    ├── App.tsx             # Main canvas router & layout
    ├── index.css           # Industrial typography & CSS animations
    ├── lib/
    │   ├── googleAuth.ts   # OAuth 2.0 & Firebase bridge
    │   └── googleDocsService.ts # Docs v1 & Drive v3 REST API
    └── components/
        ├── GoogleDocsView.tsx # Workspace Hub & spec generator
        ├── DashboardView.tsx  # Bento telemetry & live sliders
        ├── BacklogView.tsx    # Issue triage & filter engine
        └── CommandPalette.tsx # Universal ⌘+K shortcut engine`}</pre>
                </div>
              </div>
              <div className="pt-4 border-t border-white/10 flex justify-between items-center text-[10px] font-mono text-white/50">
                <span>Compliant with standard Vite & Node.js</span>
                <span className="text-[#FF4D00]">Root README: Present ✓</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB: UI DESIGN & SCREENSHOT SHOWCASE */}
      {activeSubTab === 'ui-showcase' && (
        <div className="space-y-6 animate-fade-in">
          {/* Top Switcher Ribbon */}
          <div className="bg-[#111111] border border-white/10 p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
              <div>
                <div className="text-[9px] font-mono font-bold text-[#FF4D00] uppercase tracking-[0.25em] mb-1">
                  LAYOUT ANATOMY & UI SCREENSHOTS
                </div>
                <h3 className="text-[22px] font-serif italic text-white">
                  High-Fidelity Interface Wireframes & Previews
                </h3>
              </div>

              {/* View Selectors */}
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'dashboard', label: '📊 Dashboard Bento', tag: 'Telemetry' },
                  { id: 'docs', label: '📄 Docs RFC Hub', tag: 'Workspace' },
                  { id: 'backlog', label: '📋 Backlog & Issues', tag: 'Kanban' },
                  { id: 'task-detail', label: '🔍 Task Chrono Drawer', tag: 'Detail' },
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedScreenPreview(s.id as any)}
                    className={`px-3 py-1.5 text-[11px] font-mono font-bold uppercase tracking-wider border transition-colors cursor-pointer interactive-btn ${
                      selectedScreenPreview === s.id
                        ? 'bg-[#FF4D00] text-white border-[#FF4D00]'
                        : 'bg-white/5 text-white/60 border-white/10 hover:text-white'
                    }`}
                  >
                    <span>{s.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* SCREEN 1: DASHBOARD BENTO */}
            {selectedScreenPreview === 'dashboard' && (
              <div className="space-y-4 animate-fade-in">
                <div className="bg-[#090909] border border-white/15 p-4 rounded-sm">
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-[10px] font-mono">
                    <span className="text-[#FF4D00] font-bold uppercase">SCREEN PREVIEW: TELEMETRY DASHBOARD (1400px MAX CANVAS)</span>
                    <span className="text-white/40">Breakpoint: Desktop & XL Grid</span>
                  </div>

                  {/* Visual Screen Mockup */}
                  <div className="bg-[#141414] border border-white/10 p-4 font-mono text-[11px] text-white space-y-3">
                    {/* Header Bar */}
                    <div className="flex justify-between items-center bg-[#1a1a1a] p-2.5 border border-white/10">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 bg-[#FF4D00] rounded-xs inline-block" />
                        <span className="font-bold text-white tracking-wider">TASKFLOW / SPRINT 42</span>
                        <span className="text-[9px] bg-[#22C55E]/15 text-[#22C55E] px-1.5 py-0.5 border border-[#22C55E]/30">ACTIVE</span>
                      </div>
                      <div className="flex gap-2">
                        <span className="bg-white/10 text-white px-2 py-0.5 text-[10px]">VELOCITY: 85 PTS</span>
                        <span className="bg-white text-black font-bold px-2 py-0.5 text-[10px]">EXPORT</span>
                      </div>
                    </div>

                    {/* Interactive Controls Row */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-[10px]">
                      <div className="p-2.5 bg-[#0e0e0e] border border-[#22C55E]/30">
                        <span className="text-[#22C55E] font-bold block mb-1">● LIVE STREAM ACTIVE</span>
                        <span className="text-white/40 text-[9px]">Click to toggle real-time event pipeline</span>
                      </div>
                      <div className="p-2.5 bg-[#0e0e0e] border border-white/10">
                        <span className="text-white/60 font-bold block mb-1">⚡ QUICK DISPATCH FORM</span>
                        <span className="text-[#FF4D00] text-[9px]">Direct queue ingestion input</span>
                      </div>
                      <div className="p-2.5 bg-[#0e0e0e] border border-white/10">
                        <span className="text-[#FF4D00] font-bold block mb-1">TARGET SLIDER: 85 PTS</span>
                        <div className="w-full bg-white/20 h-1 mt-1.5"><div className="bg-[#FF4D00] h-1 w-[65%]" /></div>
                      </div>
                    </div>

                    {/* Bento Row */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-[10px]">
                      <div className="p-3 bg-[#0e0e0e] border border-white/10">
                        <span className="text-white/40 text-[8px] uppercase block">Velocity SLA</span>
                        <span className="text-[16px] font-bold text-white">94.2%</span>
                        <span className="text-[#22C55E] text-[8px] block">+14.2% sprint</span>
                      </div>
                      <div className="p-3 bg-[#0e0e0e] border border-white/10">
                        <span className="text-white/40 text-[8px] uppercase block">Active PRs</span>
                        <span className="text-[16px] font-bold text-white">12 Pending</span>
                        <span className="text-white/40 text-[8px] block">3 in review</span>
                      </div>
                      <div className="p-3 bg-[#0e0e0e] border border-white/10">
                        <span className="text-white/40 text-[8px] uppercase block">Test Coverage</span>
                        <span className="text-[16px] font-bold text-white">88.4%</span>
                        <span className="text-emerald-400 text-[8px] block">142/142 Passing</span>
                      </div>
                      <div className="p-3 bg-[#0e0e0e] border border-white/10">
                        <span className="text-white/40 text-[8px] uppercase block">Cluster Health</span>
                        <span className="text-[16px] font-bold text-[#22C55E]">100% OK</span>
                        <span className="text-white/40 text-[8px] block">0 Active Incidents</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-[10px] font-mono text-white/50 pt-2 border-t border-white/5">
                    <span>📐 Grid Ratio: 4-Column Fluid Bento</span>
                    <span>🎨 Palette: Charcoal #0E0E0E + Flare #FF4D00</span>
                    <span>⚡ Features: Real-time dynamic sliders</span>
                  </div>
                </div>
              </div>
            )}

            {/* SCREEN 2: GOOGLE DOCS WORKSPACE */}
            {selectedScreenPreview === 'docs' && (
              <div className="space-y-4 animate-fade-in">
                <div className="bg-[#090909] border border-white/15 p-4 rounded-sm">
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-[10px] font-mono">
                    <span className="text-[#4285F4] font-bold uppercase">SCREEN PREVIEW: GOOGLE WORKSPACE DOCS HUB (2-PANE MASTER-DETAIL)</span>
                    <span className="text-white/40">API v1 & Drive v3 Connected</span>
                  </div>

                  <div className="bg-[#141414] border border-white/10 p-4 font-mono text-[11px] text-white">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                      {/* Left Pane (Drive Files) */}
                      <div className="md:col-span-4 bg-[#0e0e0e] border border-white/10 p-3 space-y-2">
                        <div className="flex justify-between items-center text-[9px] text-[#4285F4] font-bold pb-1.5 border-b border-white/10">
                          <span>GOOGLE DRIVE DIRECTORY</span>
                          <span>3 RFCs</span>
                        </div>
                        <div className="p-2 bg-[#4285F4]/10 border border-[#4285F4]/40 text-white text-[10px]">
                          <div className="font-bold">📄 RFC-104: Event Stream</div>
                          <div className="text-[8px] text-white/50">Updated 2h ago by Alex</div>
                        </div>
                        <div className="p-2 bg-white/[0.02] border border-white/5 text-white/70 text-[10px]">
                          <div className="font-bold">📄 Sprint 42 Retrospective</div>
                          <div className="text-[8px] text-white/40">Updated yesterday</div>
                        </div>
                        <div className="p-2 bg-white/[0.02] border border-white/5 text-white/70 text-[10px]">
                          <div className="font-bold">📄 API Contract Gateway V2</div>
                          <div className="text-[8px] text-white/40">Updated 3d ago</div>
                        </div>
                      </div>

                      {/* Right Pane (Live Reader & Rest Append) */}
                      <div className="md:col-span-8 bg-[#0e0e0e] border border-white/10 p-3 flex flex-col justify-between space-y-3">
                        <div>
                          <div className="flex justify-between items-center pb-2 border-b border-white/10">
                            <div>
                              <div className="font-bold text-white text-[12px]">RFC-104: Distributed Event Streaming Architecture</div>
                              <div className="text-[9px] text-white/40">Doc ID: 1aBcD_9981 • Rev: 42 • Live Google Docs API</div>
                            </div>
                            <span className="text-[9px] font-bold bg-[#4285F4] text-white px-2 py-0.5">EDIT IN DOCS</span>
                          </div>

                          <div className="mt-2 text-[10px] text-white/70 space-y-1.5 leading-relaxed font-sans">
                            <p className="font-mono text-[#4285F4] text-[9px] font-bold">1. ABSTRACT & SCOPE</p>
                            <p>This technical specification outlines the transition from asynchronous polling to real-time distributed event streaming utilizing gRPC and high-throughput brokers.</p>
                            <p className="font-mono text-[#4285F4] text-[9px] font-bold pt-1">2. ARCHITECTURAL TOPOLOGY</p>
                            <p>Event producers emit typed payloads into partitioned topic queues with consumer group offsets.</p>
                          </div>
                        </div>

                        <div className="pt-2 border-t border-white/10 flex justify-between items-center text-[9px] font-mono text-white/40">
                          <span>Status: Bi-Directional Synchronized ✓</span>
                          <span className="text-[#4285F4]">Append Decision Note [+ ]</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-[10px] font-mono text-white/50 pt-2 border-t border-white/5">
                    <span>📐 Master-Detail Layout</span>
                    <span>🔐 OAuth 2.0 Identity Bound</span>
                    <span>📑 Auto-parsed markdown RFCs</span>
                  </div>
                </div>
              </div>
            )}

            {/* SCREEN 3: BACKLOG & ISSUES */}
            {selectedScreenPreview === 'backlog' && (
              <div className="space-y-4 animate-fade-in">
                <div className="bg-[#090909] border border-white/15 p-4 rounded-sm">
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-[10px] font-mono">
                    <span className="text-[#FF4D00] font-bold uppercase">SCREEN PREVIEW: ENGINEERING BACKLOG & ISSUE TRIAGE</span>
                    <span className="text-white/40">Filter & Hotkey Engine Active</span>
                  </div>

                  <div className="bg-[#141414] border border-white/10 p-3 font-mono text-[10px] text-white space-y-2">
                    <div className="flex justify-between items-center bg-[#1a1a1a] p-2 border border-white/10">
                      <div className="flex gap-2">
                        <span className="px-2 py-0.5 bg-white/10 text-white">ALL PRIORITIES ▾</span>
                        <span className="px-2 py-0.5 bg-white/10 text-white">SPRINT 42 ▾</span>
                        <span className="px-2 py-0.5 bg-white/10 text-white">ALL ASSIGNEES ▾</span>
                      </div>
                      <span className="bg-[#FF4D00] text-white font-bold px-2 py-0.5">+ NEW TASK (C)</span>
                    </div>

                    <div className="space-y-1.5">
                      <div className="p-2.5 bg-[#0e0e0e] border border-white/10 flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="text-[#FF4D00] font-bold">TF-101</span>
                          <span className="text-white font-sans text-[11px]">Migrate event dispatch pipeline to Kafka topic</span>
                          <span className="text-[8px] bg-red-500/20 text-red-400 px-1 border border-red-500/30">HIGH</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-white/40">8 pts</span>
                          <span className="text-white/70">@alex</span>
                          <span className="bg-amber-500/20 text-amber-300 px-1.5 py-0.5 text-[9px]">IN_PROGRESS</span>
                        </div>
                      </div>

                      <div className="p-2.5 bg-[#0e0e0e] border border-white/10 flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="text-[#4285F4] font-bold">TF-102</span>
                          <span className="text-white font-sans text-[11px]">Add OAuth2 scope verification for Google Docs v1</span>
                          <span className="text-[8px] bg-blue-500/20 text-blue-400 px-1 border border-blue-500/30">DOCS</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-white/40">5 pts</span>
                          <span className="text-white/70">@sarah</span>
                          <span className="bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 text-[9px]">DONE</span>
                        </div>
                      </div>

                      <div className="p-2.5 bg-[#0e0e0e] border border-white/10 flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="text-white/60 font-bold">TF-103</span>
                          <span className="text-white font-sans text-[11px]">Investigate intermittent WebSocket reconnect latency</span>
                          <span className="text-[8px] bg-yellow-500/20 text-yellow-400 px-1 border border-yellow-500/30">BUG</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-white/40">3 pts</span>
                          <span className="text-white/70">@david</span>
                          <span className="bg-white/10 text-white/60 px-1.5 py-0.5 text-[9px]">TODO</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-[10px] font-mono text-white/50 pt-2 border-t border-white/5">
                    <span>⚡ Instant table/card view switch</span>
                    <span>🎯 Real-time subtask checklists</span>
                    <span>🔍 Full-text multi-criteria search</span>
                  </div>
                </div>
              </div>
            )}

            {/* SCREEN 4: TASK DETAIL CHRONO DRAWER */}
            {selectedScreenPreview === 'task-detail' && (
              <div className="space-y-4 animate-fade-in">
                <div className="bg-[#090909] border border-white/15 p-4 rounded-sm">
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-[10px] font-mono">
                    <span className="text-white font-bold uppercase">SCREEN PREVIEW: TASK INSPECTION & TIME CHRONO</span>
                    <span className="text-white/40">Deep Inspection Modal</span>
                  </div>

                  <div className="bg-[#141414] border border-white/10 p-4 font-mono text-[10px] text-white">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                      <div className="md:col-span-8 bg-[#0e0e0e] border border-white/10 p-3 space-y-2">
                        <div className="text-[12px] font-bold text-white">TF-101: Migrate event dispatch pipeline to Kafka topic</div>
                        <p className="text-[10px] text-white/70 font-sans leading-relaxed">
                          Refactor telemetry pipeline from HTTP long-polling to partitioned Apache Kafka cluster with snappy compression.
                        </p>
                        <div className="pt-2 border-t border-white/10 text-[9px] text-[#4285F4] flex items-center gap-1.5">
                          <span className="material-symbols-outlined text-[13px]">description</span>
                          <span>Linked Spec: RFC-104 (Google Workspace Doc)</span>
                        </div>
                      </div>

                      <div className="md:col-span-4 bg-[#0e0e0e] border border-white/10 p-3 space-y-2">
                        <div className="text-[9px] text-[#FF4D00] font-bold uppercase">TIME TRACKING CHRONO</div>
                        <div className="text-[16px] font-bold text-white">4h 30m / 8h Est</div>
                        <div className="w-full bg-white/10 h-1.5"><div className="bg-[#FF4D00] h-1.5 w-[56%]" /></div>
                        <div className="text-[8px] text-white/40">Logged today by @alex: +2h 15m</div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-[10px] font-mono text-white/50 pt-2 border-t border-white/5">
                    <span>⏱️ Micro-chrono time logger</span>
                    <span>📑 Auto-linked Google Docs RFC</span>
                    <span>🔄 Direct status state transitions</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Design System & Visual Tokens */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#111111] border border-white/10 p-4">
              <div className="text-[9px] font-mono font-bold text-[#FF4D00] uppercase tracking-[0.2em] mb-2">
                COLOR TOKENS & CONTRAST
              </div>
              <div className="space-y-2 text-[11px] font-mono">
                <div className="flex items-center justify-between p-1.5 bg-[#0e0e0e] border border-white/10">
                  <span className="flex items-center gap-2"><span className="w-3 h-3 bg-[#0e0e0e] border border-white/20 inline-block" /> Canvas Base</span>
                  <span className="text-white/50">#0E0E0E</span>
                </div>
                <div className="flex items-center justify-between p-1.5 bg-[#0e0e0e] border border-white/10">
                  <span className="flex items-center gap-2"><span className="w-3 h-3 bg-[#FF4D00] inline-block" /> Primary Flare</span>
                  <span className="text-[#FF4D00]">#FF4D00</span>
                </div>
                <div className="flex items-center justify-between p-1.5 bg-[#0e0e0e] border border-white/10">
                  <span className="flex items-center gap-2"><span className="w-3 h-3 bg-[#4285F4] inline-block" /> Docs Blue</span>
                  <span className="text-[#4285F4]">#4285F4</span>
                </div>
                <div className="flex items-center justify-between p-1.5 bg-[#0e0e0e] border border-white/10">
                  <span className="flex items-center gap-2"><span className="w-3 h-3 bg-[#22C55E] inline-block" /> Success Emerald</span>
                  <span className="text-[#22C55E]">#22C55E</span>
                </div>
              </div>
            </div>

            <div className="bg-[#111111] border border-white/10 p-4">
              <div className="text-[9px] font-mono font-bold text-[#4285F4] uppercase tracking-[0.2em] mb-2">
                TYPOGRAPHY SCALE
              </div>
              <div className="space-y-2 text-[11px]">
                <div className="p-1.5 bg-[#0e0e0e] border border-white/10 font-serif italic text-white text-[14px]">
                  Playfair / Serif Headings
                </div>
                <div className="p-1.5 bg-[#0e0e0e] border border-white/10 font-sans text-white text-[12px]">
                  Inter / Clean Body Copy
                </div>
                <div className="p-1.5 bg-[#0e0e0e] border border-white/10 font-mono text-white text-[11px]">
                  JetBrains Mono / Telemetry & Keys
                </div>
              </div>
            </div>

            <div className="bg-[#111111] border border-white/10 p-4">
              <div className="text-[9px] font-mono font-bold text-emerald-400 uppercase tracking-[0.2em] mb-2">
                RESPONSIVE BREAKPOINTS
              </div>
              <div className="space-y-2 text-[11px] font-mono">
                <div className="flex justify-between p-1.5 bg-[#0e0e0e] border border-white/10">
                  <span className="text-white">Mobile View</span>
                  <span className="text-white/40">&lt; 640px (1-Col)</span>
                </div>
                <div className="flex justify-between p-1.5 bg-[#0e0e0e] border border-white/10">
                  <span className="text-white">Tablet & Laptop</span>
                  <span className="text-white/40">768px - 1024px</span>
                </div>
                <div className="flex justify-between p-1.5 bg-[#0e0e0e] border border-white/10">
                  <span className="text-white">Desktop & XL</span>
                  <span className="text-[#22C55E]">1400px Max Fluid</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: INTERACTIVE CLI & SETUP SIMULATOR */}
      {activeSubTab === 'quickstart' && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-[#111111] border border-white/10 p-6 md:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
              <div>
                <div className="text-[9px] font-mono font-bold text-[#FF4D00] uppercase tracking-[0.25em] mb-1">
                  INTERACTIVE PACKAGE MANAGER SIMULATOR
                </div>
                <h3 className="text-[20px] font-serif italic text-white">Select Your Package Manager</h3>
              </div>

              {/* Package Manager Buttons */}
              <div className="flex gap-2">
                {(['npm', 'bun', 'pnpm', 'yarn'] as const).map((mgr) => (
                  <button
                    key={mgr}
                    onClick={() => setSelectedPkgManager(mgr)}
                    className={`px-3 py-1.5 text-[11px] font-mono uppercase font-bold border transition-colors cursor-pointer ${
                      selectedPkgManager === mgr
                        ? 'bg-[#FF4D00] text-white border-[#FF4D00]'
                        : 'bg-white/5 text-white/60 border-white/10 hover:text-white'
                    }`}
                  >
                    {mgr}
                  </button>
                ))}
              </div>
            </div>

            {/* Step-by-Step Interactive Commands */}
            <div className="space-y-4">
              {/* Step 1 */}
              <div className="bg-[#090909] border border-white/10 p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono font-bold text-white/50 uppercase">
                    Step 1: Clone Repository
                  </span>
                  <button
                    onClick={() => handleCopyCode('git clone https://github.com/your-org/taskflow-dashboard.git\ncd taskflow-dashboard', 'step1')}
                    className="text-[10px] font-mono text-[#FF4D00] hover:underline cursor-pointer"
                  >
                    {copiedSection === 'step1' ? 'Copied! ✓' : 'Copy'}
                  </button>
                </div>
                <div className="font-mono text-[12px] text-white bg-black/40 p-2.5 border border-white/5">
                  <code>git clone https://github.com/your-org/taskflow-dashboard.git<br />cd taskflow-dashboard</code>
                </div>
              </div>

              {/* Step 2 */}
              <div className="bg-[#090909] border border-white/10 p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono font-bold text-white/50 uppercase">
                    Step 2: Install Dependencies ({selectedPkgManager})
                  </span>
                  <button
                    onClick={() => handleCopyCode(packageCommands[selectedPkgManager].install, 'step2')}
                    className="text-[10px] font-mono text-[#FF4D00] hover:underline cursor-pointer"
                  >
                    {copiedSection === 'step2' ? 'Copied! ✓' : 'Copy'}
                  </button>
                </div>
                <div className="font-mono text-[12px] text-emerald-400 bg-black/40 p-2.5 border border-white/5">
                  <code>{packageCommands[selectedPkgManager].install}</code>
                </div>
              </div>

              {/* Step 3 */}
              <div className="bg-[#090909] border border-white/10 p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono font-bold text-white/50 uppercase">
                    Step 3: Launch Local Development Server
                  </span>
                  <button
                    onClick={() => handleCopyCode(packageCommands[selectedPkgManager].dev, 'step3')}
                    className="text-[10px] font-mono text-[#FF4D00] hover:underline cursor-pointer"
                  >
                    {copiedSection === 'step3' ? 'Copied! ✓' : 'Copy'}
                  </button>
                </div>
                <div className="font-mono text-[12px] text-[#61DAFB] bg-black/40 p-2.5 border border-white/5">
                  <code>{packageCommands[selectedPkgManager].dev}</code>
                </div>
                <div className="text-[10px] font-mono text-white/40 mt-1.5">
                  Binding to <code>http://0.0.0.0:3000</code> or <code>http://localhost:3000</code>
                </div>
              </div>

              {/* Step 4 */}
              <div className="bg-[#090909] border border-white/10 p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono font-bold text-white/50 uppercase">
                    Step 4: Build for Production Distribution
                  </span>
                  <button
                    onClick={() => handleCopyCode(packageCommands[selectedPkgManager].build, 'step4')}
                    className="text-[10px] font-mono text-[#FF4D00] hover:underline cursor-pointer"
                  >
                    {copiedSection === 'step4' ? 'Copied! ✓' : 'Copy'}
                  </button>
                </div>
                <div className="font-mono text-[12px] text-white bg-black/40 p-2.5 border border-white/5">
                  <code>{packageCommands[selectedPkgManager].build}</code>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: WORKSPACE & REST APIS TESTER */}
      {activeSubTab === 'api-reference' && (
        <div className="space-y-6 animate-fade-in">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* API Endpoint List */}
            <div className="lg:col-span-4 bg-[#111111] border border-white/10 p-4 space-y-2">
              <div className="text-[9px] font-mono font-bold text-[#FF4D00] uppercase tracking-[0.2em] mb-2">
                WORKSPACE API SPECIFICATIONS
              </div>

              {[
                { id: 'listDocs', method: 'GET', path: '/drive/v3/files?q=mimeType=doc', label: 'List Google Docs (Drive V3)' },
                { id: 'getDoc', method: 'GET', path: '/docs/v1/documents/:id', label: 'Retrieve Document (Docs V1)' },
                { id: 'createDoc', method: 'POST', path: '/docs/v1/documents', label: 'Create New RFC Spec (Docs V1)' },
              ].map((endpoint) => (
                <div
                  key={endpoint.id}
                  onClick={() => {
                    setApiEndpointSelected(endpoint.id);
                    setApiSimulatorOutput(null);
                  }}
                  className={`p-3 border transition-colors cursor-pointer interactive-btn ${
                    apiEndpointSelected === endpoint.id
                      ? 'bg-white/10 border-[#4285F4] text-white'
                      : 'bg-white/[0.02] border-white/5 text-white/60 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2 font-mono text-[10px] mb-1">
                    <span className={`px-1.5 py-0.5 font-bold ${endpoint.method === 'GET' ? 'bg-[#4285F4]/20 text-[#4285F4]' : 'bg-emerald-500/20 text-emerald-400'}`}>
                      {endpoint.method}
                    </span>
                    <span className="text-white/40 truncate">{endpoint.path}</span>
                  </div>
                  <div className="text-[12px] font-medium text-white/90">{endpoint.label}</div>
                </div>
              ))}

              <div className="pt-3 border-t border-white/10 text-[10px] font-mono text-white/40">
                All requests require OAuth 2.0 Bearer Token in <code className="text-white">Authorization</code> header.
              </div>
            </div>

            {/* Interactive Runner Preview */}
            <div className="lg:col-span-8 bg-[#111111] border border-white/10 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#4285F4]" />
                    <span className="text-[12px] font-mono font-bold text-white uppercase">
                      API Sandbox Simulator
                    </span>
                  </div>

                  <button
                    id="btn-run-api-sim"
                    onClick={handleSimulateApiCall}
                    disabled={isSimulatingApi}
                    className="px-4 py-1.5 bg-[#4285F4] hover:bg-[#3367d6] text-white text-[10px] font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer interactive-btn disabled:opacity-50"
                  >
                    {isSimulatingApi ? 'Executing API Call...' : '▶ Send Test Request'}
                  </button>
                </div>

                <div className="bg-[#090909] border border-white/10 p-4 font-mono text-[12px] min-h-[300px] max-h-[420px] overflow-y-auto">
                  {isSimulatingApi ? (
                    <div className="py-20 text-center text-[#4285F4] animate-pulse">
                      Dispatching OAuth request to Google API Gateway...
                    </div>
                  ) : apiSimulatorOutput ? (
                    <pre className="text-emerald-400">{apiSimulatorOutput}</pre>
                  ) : (
                    <div className="py-20 text-center text-white/30">
                      Click &ldquo;Send Test Request&rdquo; to simulate a live payload response.
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-white/40">
                <span>Protocol: HTTPS / TLS 1.3</span>
                <span>Response Format: JSON</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: SYSTEM ARCHITECTURE & TOPOLOGY */}
      {activeSubTab === 'architecture' && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-[#111111] border border-white/10 p-6 md:p-8">
            <div className="text-[9px] font-mono font-bold text-[#FF4D00] uppercase tracking-[0.25em] mb-2">
              SYSTEM ARCHITECTURAL TOPOLOGY
            </div>
            <h3 className="text-[22px] font-serif italic text-white mb-4">
              High-Throughput State & Google Workspace Flow
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-[#090909] border border-white/10 p-4 relative">
                <div className="text-[#FF4D00] font-mono text-[10px] font-bold uppercase mb-1">01. CLIENT ENGINE</div>
                <h4 className="text-[14px] font-medium text-white mb-2">React 19 & Concurrent State</h4>
                <p className="text-[11px] text-white/60 leading-relaxed">
                  Sub-millisecond reactivity with strict immutability, optimistic task transitions, and tactile UI components.
                </p>
              </div>

              <div className="bg-[#090909] border border-white/10 p-4 relative">
                <div className="text-[#4285F4] font-mono text-[10px] font-bold uppercase mb-1">02. WORKSPACE BRIDGE</div>
                <h4 className="text-[14px] font-medium text-white mb-2">Google Docs REST Engine</h4>
                <p className="text-[11px] text-white/60 leading-relaxed">
                  Live parsing of technical RFCs, sprint retrospectives, and batch mutations directly targeting Google Drive files.
                </p>
              </div>

              <div className="bg-[#090909] border border-white/10 p-4 relative">
                <div className="text-emerald-400 font-mono text-[10px] font-bold uppercase mb-1">03. IDENTITY & TELEMETRY</div>
                <h4 className="text-[14px] font-medium text-white mb-2">OAuth 2.0 Security Layer</h4>
                <p className="text-[11px] text-white/60 leading-relaxed">
                  Client-side Google Identity token acquisition with safe session fallback and real-time metric sliders.
                </p>
              </div>
            </div>

            {/* Architecture ASCII Map */}
            <div className="bg-[#090909] border border-white/10 p-5 font-mono text-[11px] text-white/80 overflow-x-auto leading-normal">
              <pre>{`+-----------------------------------------------------------------------------+
|                               TASKFLOW CLIENT                               |
|   (React 19 + Tailwind v4 + Concurrent State + Keyboard Command Palette)    |
+--------------------------------------+--------------------------------------+
                                       |
                   +-------------------+-------------------+
                   |                                       |
                   v                                       v
+--------------------------------------+ +------------------------------------+
|        TASK & SPRINTS ENGINE         | |      WORKSPACE DOCS CONNECTOR      |
|  - Backlog State Machine             | |  - Google Drive V3 Search API      |
|  - Time Logging & Subtask Tree       | |  - Google Docs V1 Parser & Append  |
|  - Velocity Dynamic Calculations     | |  - RFC Spec Template Factory       |
+--------------------------------------+ +------------------------------------+
                   |                                       |
                   v                                       v
+--------------------------------------+ +------------------------------------+
|       LOCAL PERSISTENCE / MEM        | |         GOOGLE CLOUD / APIS        |
|  - Instant In-Session Cache          | |  - OAuth 2.0 Authorization Header  |
|  - Immediate Optimistic Feedback     | |  - HTTPS / REST Secure Channel     |
+--------------------------------------+ +------------------------------------+`}</pre>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: KEYBOARD SHORTCUTS MATRIX */}
      {activeSubTab === 'shortcuts' && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-[#111111] border border-white/10 p-6 md:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
              <div>
                <div className="text-[9px] font-mono font-bold text-[#FF4D00] uppercase tracking-[0.25em] mb-1">
                  TACTILE WORKFLOW SPEED
                </div>
                <h3 className="text-[20px] font-serif italic text-white">Keyboard Shortcuts & Hotkeys</h3>
              </div>

              <div className="w-full sm:w-64 relative">
                <input
                  type="text"
                  value={shortcutFilter}
                  onChange={(e) => setShortcutFilter(e.target.value)}
                  placeholder="Filter shortcuts..."
                  className="w-full bg-[#161616] border border-white/15 px-3 py-1.5 text-[11px] text-white placeholder:text-white/30 focus:border-[#FF4D00] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredShortcuts.map((s, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3.5 bg-white/[0.02] border border-white/10 hover:border-white/20 transition-colors"
                >
                  <div className="min-w-0 flex-1 pr-3">
                    <div className="text-[12px] font-medium text-white leading-tight">{s.action}</div>
                    <div className="flex items-center gap-2 text-[9px] font-mono text-white/40 mt-1">
                      <span className="text-[#FF4D00] uppercase">{s.category}</span>
                      <span>•</span>
                      <span>Scope: {s.scope}</span>
                    </div>
                  </div>
                  <kbd className="font-mono text-[10px] bg-white/10 px-2.5 py-1 border border-white/20 text-white font-bold shrink-0">
                    {s.key}
                  </kbd>
                </div>
              ))}
            </div>

            {filteredShortcuts.length === 0 && (
              <div className="text-center py-10 text-[12px] font-mono text-white/40">
                No shortcuts found matching &ldquo;{shortcutFilter}&rdquo;
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
};
