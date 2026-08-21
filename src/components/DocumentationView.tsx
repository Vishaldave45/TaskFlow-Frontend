import React, { useState } from 'react';

export const DocumentationView: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'readme' | 'quickstart' | 'api-reference' | 'shortcuts' | 'architecture'>('readme');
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
