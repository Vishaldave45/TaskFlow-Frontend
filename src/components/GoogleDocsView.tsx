import React, { useState, useEffect } from 'react';
import { User as FirebaseUser } from 'firebase/auth';
import { initAuth, googleSignIn, logout, getAccessToken } from '../lib/googleAuth';
import {
  listGoogleDocs,
  getGoogleDoc,
  createGoogleDoc,
  appendGoogleDoc,
  GoogleDocSummary,
  GoogleDocDetail,
} from '../lib/googleDocsService';

// Default templates for quick access
const SAMPLE_DOCS: GoogleDocSummary[] = [
  {
    id: 'doc-sample-1',
    name: 'RFC-104: Distributed Event Streaming Architecture',
    modifiedTime: '2026-08-20T18:30:00Z',
    webViewLink: 'https://docs.google.com/document/u/0/',
    owners: [{ displayName: 'Alex Chen', emailAddress: 'alex.chen@taskflow.internal' }],
  },
  {
    id: 'doc-sample-2',
    name: 'Sprint 42: Retrospective & Core Engine Latency Analysis',
    modifiedTime: '2026-08-19T14:15:00Z',
    webViewLink: 'https://docs.google.com/document/u/0/',
    owners: [{ displayName: 'Sarah Chen', emailAddress: 'sarah.chen@taskflow.internal' }],
  },
  {
    id: 'doc-sample-3',
    name: 'WebSocket Gateway Protocol & Reconnect Tolerances',
    modifiedTime: '2026-08-18T09:45:00Z',
    webViewLink: 'https://docs.google.com/document/u/0/',
    owners: [{ displayName: 'Marcus Vance', emailAddress: 'marcus.v@taskflow.internal' }],
  },
];

export const GoogleDocsView: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Docs state
  const [docsList, setDocsList] = useState<GoogleDocSummary[]>(SAMPLE_DOCS);
  const [isLoadingDocs, setIsLoadingDocs] = useState(false);
  const [selectedDocId, setSelectedDocId] = useState<string>(SAMPLE_DOCS[0].id);
  const [selectedDocDetail, setSelectedDocDetail] = useState<GoogleDocDetail | null>(null);
  const [isLoadingDetail, setIsLoadingDetail] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Interactive elements states
  // 1. Button that changes text when clicked
  const [syncStatus, setSyncStatus] = useState<'active' | 'paused'>('active');
  const [copyButtonText, setCopyButtonText] = useState<string>('Copy Doc Reference');
  const [auditButtonState, setAuditButtonState] = useState<'idle' | 'running' | 'completed'>('idle');

  // 2. Simple form with input field and submit button
  const [newDocTitle, setNewDocTitle] = useState('');
  const [docTemplateType, setDocTemplateType] = useState('RFC Architecture Spec');
  const [isCreatingDoc, setIsCreatingDoc] = useState(false);
  const [formFeedback, setFormFeedback] = useState<string | null>(null);

  // 3. Slider that updates displayed value
  const [specDepth, setSpecDepth] = useState<number>(65);

  // Append note form state
  const [noteToAppend, setNoteToAppend] = useState('');
  const [isAppending, setIsAppending] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  // Initialize auth
  useEffect(() => {
    const unsubscribe = initAuth(
      (user, accessToken) => {
        setCurrentUser(user);
        setToken(accessToken);
        setAuthError(null);
        fetchLiveDocs(accessToken);
      },
      () => {
        setCurrentUser(null);
        setToken(null);
      }
    );
    return () => unsubscribe();
  }, []);

  const handleGoogleLogin = async () => {
    setIsAuthLoading(true);
    setAuthError(null);
    try {
      const res = await googleSignIn();
      if (res) {
        setCurrentUser(res.user);
        setToken(res.accessToken);
        await fetchLiveDocs(res.accessToken);
      }
    } catch (err: any) {
      if (
        err?.code === 'auth/popup-closed-by-user' ||
        err?.code === 'auth/cancelled-popup-request'
      ) {
        // User voluntarily dismissed popup, no error needed
        return;
      }
      setAuthError(err?.message || 'Unable to complete Google authentication');
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleGoogleLogout = async () => {
    await logout();
    setCurrentUser(null);
    setToken(null);
    setDocsList(SAMPLE_DOCS);
    setSelectedDocDetail(null);
  };

  const fetchLiveDocs = async (accessToken: string) => {
    setIsLoadingDocs(true);
    try {
      const liveFiles = await listGoogleDocs(accessToken);
      if (liveFiles && liveFiles.length > 0) {
        setDocsList(liveFiles);
        setSelectedDocId(liveFiles[0].id);
        fetchDocDetail(liveFiles[0].id, accessToken);
      }
    } catch (err) {
      console.warn('Could not list drive files, keeping starter documents', err);
    } finally {
      setIsLoadingDocs(false);
    }
  };

  const fetchDocDetail = async (docId: string, accessToken?: string) => {
    setSelectedDocId(docId);
    const activeToken = accessToken || token;

    if (!activeToken || docId.startsWith('doc-sample-')) {
      // Local fallback mock detail
      const sample = SAMPLE_DOCS.find((d) => d.id === docId) || SAMPLE_DOCS[0];
      setSelectedDocDetail({
        documentId: sample.id,
        title: sample.name,
        bodyText: `== ${sample.name} ==\n\n1. EXECUTIVE SUMMARY\nThis technical specification establishes the high-throughput architecture and fault-tolerant requirements for TaskFlow core services.\n\n2. REPLICATION & STATE CONSISTENCY\n- Protocol: Bi-directional WebSocket stream over TLS 1.3\n- Message Serialization: Binary Protocol Buffers\n- Heartbeat Interval: 15,000ms\n- Partition Tolerance: Multi-region active replication\n\n3. ACCEPTANCE CRITERIA & LOAD BENCHMARKS\n- 99.99th percentile write latency under 12ms\n- Max buffer size: 50,000 pending mutations per worker node\n- Automatic rollback triggered on telemetry degradation\n\n4. SECURITY & PERMISSIONS\nOAuth Scopes Authorized: documents, drive.file, drive.readonly\nSigned by Engineering Architecture Review Board.`,
      });
      return;
    }

    setIsLoadingDetail(true);
    try {
      const detail = await getGoogleDoc(docId, activeToken);
      setSelectedDocDetail(detail);
    } catch (err: any) {
      console.error('Failed to load Google Doc detail', err);
      setSelectedDocDetail({
        documentId: docId,
        title: 'Error loading document content',
        bodyText: `Could not retrieve live document body: ${err.message}. Please verify Google account permissions.`,
      });
    } finally {
      setIsLoadingDetail(false);
    }
  };

  // 1. Text changing button handlers
  const handleToggleSync = () => {
    setSyncStatus((prev) => (prev === 'active' ? 'paused' : 'active'));
  };

  const handleCopyDocReference = () => {
    const textToCopy = `[Google Doc: ${selectedDocDetail?.title || 'Spec Document'}](${selectedDocDetail ? `https://docs.google.com/document/d/${selectedDocDetail.documentId}/edit` : 'https://docs.google.com'})`;
    navigator.clipboard.writeText(textToCopy);
    setCopyButtonText('Reference Copied! ✓');
    setTimeout(() => {
      setCopyButtonText('Copy Doc Reference');
    }, 2200);
  };

  const handleRunAudit = () => {
    setAuditButtonState('running');
    setTimeout(() => {
      setAuditButtonState('completed');
      setTimeout(() => {
        setAuditButtonState('idle');
      }, 3500);
    }, 1500);
  };

  // 2. Simple form submission handler
  const handleCreateDocumentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocTitle.trim()) return;

    setIsCreatingDoc(true);
    setFormFeedback(null);

    const initialTemplateContent = `# ${newDocTitle.trim()}\nType: ${docTemplateType}\nGenerated: ${new Date().toLocaleString()}\nAuthor: ${currentUser?.displayName || 'Alex Chen'}\nTarget Coverage: ${specDepth}%\n\n## 1. Objective & Background\nThis document defines the implementation specifications, SLA guarantees, and security policies for this engineering phase.\n\n## 2. Technical Design & Architecture\n- Scalability Target: High Availability\n- Verification Index: Tier 1 Architecture Standards\n\n## 3. Action Items & Verification Milestones\n- [ ] Core integration unit tests passing\n- [ ] Performance benchmark under maximum throughput\n`;

    try {
      if (token) {
        const created = await createGoogleDoc(newDocTitle.trim(), initialTemplateContent, token);
        setDocsList((prev) => [created, ...prev]);
        setSelectedDocId(created.id);
        fetchDocDetail(created.id, token);
        setFormFeedback(`Created "${created.name}" in Google Docs successfully!`);
      } else {
        // Create local simulated doc
        const newLocalDoc: GoogleDocSummary = {
          id: `doc-${Date.now()}`,
          name: newDocTitle.trim(),
          modifiedTime: new Date().toISOString(),
          webViewLink: 'https://docs.google.com/document/u/0/',
          owners: [{ displayName: 'Alex Chen', emailAddress: 'alex.chen@taskflow.internal' }],
        };
        setDocsList((prev) => [newLocalDoc, ...prev]);
        setSelectedDocId(newLocalDoc.id);
        setSelectedDocDetail({
          documentId: newLocalDoc.id,
          title: newLocalDoc.name,
          bodyText: initialTemplateContent,
        });
        setFormFeedback(`Draft document "${newLocalDoc.name}" ready (Sign in with Google to sync directly to Drive).`);
      }
      setNewDocTitle('');
    } catch (err: any) {
      setFormFeedback(`Error: ${err.message}`);
    } finally {
      setIsCreatingDoc(false);
      setTimeout(() => setFormFeedback(null), 4000);
    }
  };

  // Safe mutation handler with confirmation
  const handleAppendConfirm = async () => {
    setShowConfirmModal(false);
    if (!noteToAppend.trim()) return;

    setIsAppending(true);
    try {
      if (token && selectedDocDetail && !selectedDocDetail.documentId.startsWith('doc-sample-')) {
        const endIndex = selectedDocDetail.rawDoc?.body?.content?.slice(-1)[0]?.endIndex || 1;
        await appendGoogleDoc(selectedDocDetail.documentId, noteToAppend.trim(), endIndex, token);
        await fetchDocDetail(selectedDocDetail.documentId, token);
      } else if (selectedDocDetail) {
        setSelectedDocDetail((prev) =>
          prev
            ? {
                ...prev,
                bodyText: `${prev.bodyText}\n\n--- Engineering Note (${new Date().toLocaleTimeString()}) ---\n${noteToAppend}`,
              }
            : null
        );
      }
      setNoteToAppend('');
    } catch (err: any) {
      alert(`Could not append note: ${err.message}`);
    } finally {
      setIsAppending(false);
    }
  };

  const filteredDocs = docsList.filter((d) =>
    d.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main
      id="google-docs-canvas"
      className="max-w-[1400px] mx-auto px-4 md:px-8 py-6 font-sans min-h-screen animate-fade-in"
    >
      {/* Header Banner */}
      <div className="mb-6 pb-5 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 bg-[#FF4D00]" />
            <span className="text-[10px] font-mono font-bold text-[#FF4D00] uppercase tracking-[0.25em]">
              GOOGLE WORKSPACE INTEGRATION
            </span>
          </div>
          <h1 className="text-[28px] md:text-[34px] font-serif italic text-white tracking-tight">
            Google Docs Architecture Hub
          </h1>
          <p className="text-[12px] text-white/50 font-mono uppercase tracking-wider mt-1">
            Live technical RFCs, sprint documentation, and engineering specs powered by Google Docs.
          </p>
        </div>

        {/* Auth / Account Action Bar */}
        <div className="flex items-center gap-3">
          {currentUser ? (
            <div className="flex items-center gap-3 bg-[#111111] border border-white/15 px-3 py-2">
              <div className="w-6 h-6 rounded-full overflow-hidden border border-[#FF4D00]/50 interactive-img">
                <img
                  src={
                    currentUser.photoURL ||
                    'https://lh3.googleusercontent.com/aida-public/AB6AXuDDFic4W12USRCdsL51ECZ9JjzXfwreWiGmQf1SxNnw7poRq5hNVKra3OvEIk13HY4fVuYvZhVDEwGGtQ8B4FLHNEcBthpeen8QmnQpI_ISSICz_BpcSjqxacmvtr0zYHXL_PKF7YMWcUNKFqspvOZXSiJIp-tnj805TRoLt9rTZfJsPce3CWsZIIWcv9Qrml-NviTfXambtPgJQHZBxmYR4kBrPQzoSJLfODLVc4lGpM15IKX_TtcEQQ'
                  }
                  alt={currentUser.displayName || 'Google User'}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="text-left">
                <div className="text-[11px] font-bold text-white leading-none">
                  {currentUser.displayName || currentUser.email}
                </div>
                <div className="text-[9px] font-mono text-emerald-400 mt-0.5 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Connected to Google Docs
                </div>
              </div>
              <button
                id="btn-google-signout"
                onClick={handleGoogleLogout}
                className="ml-2 text-[10px] font-mono uppercase text-white/40 hover:text-[#FF4D00] border-l border-white/10 pl-3 transition-colors cursor-pointer"
              >
                Disconnect
              </button>
            </div>
          ) : (
            <button
              id="btn-google-signin"
              onClick={handleGoogleLogin}
              disabled={isAuthLoading}
              className="gsi-material-button bg-white text-black px-4 py-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] hover:bg-[#FF4D00] hover:text-white transition-all duration-200 cursor-pointer shadow-md interactive-btn active:scale-95 disabled:opacity-50"
            >
              <div className="w-4 h-4 shrink-0">
                <svg viewBox="0 0 48 48" className="w-full h-full">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                </svg>
              </div>
              <span>{isAuthLoading ? 'Connecting...' : 'Sign in with Google'}</span>
            </button>
          )}
        </div>
      </div>

      {authError && (
        <div className="mb-4 p-3 bg-red-950/30 border border-red-500/30 text-red-300 text-[11px] font-mono">
          Authentication Note: {authError}
        </div>
      )}

      {/* THREE EXPLICIT INTERACTIVE UI CONTROLS BAR (Button changes text, Form, Slider) */}
      <div className="mb-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* 1. BUTTON THAT CHANGES TEXT WHEN CLICKED */}
        <div className="bg-[#111111] border border-white/10 p-4 interactive-hover-card">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[9px] font-mono font-bold text-[#FF4D00] uppercase tracking-[0.2em]">
              INTERACTIVE CONTROLS
            </span>
            <span className="w-1.5 h-1.5 bg-[#FF4D00] animate-pulse"></span>
          </div>

          <div className="text-[12px] font-bold text-white mb-2">Live Document Sync Engine</div>
          <p className="text-[11px] text-white/50 mb-3">
            Toggle real-time streaming link to Google Docs server socket.
          </p>

          <div className="space-y-2">
            <button
              id="btn-toggle-sync-state"
              onClick={handleToggleSync}
              className={`w-full py-2 px-3 text-[10px] font-mono font-bold uppercase tracking-[0.18em] transition-all duration-200 border cursor-pointer flex items-center justify-center gap-2 ${
                syncStatus === 'active'
                  ? 'bg-[#FF4D00]/15 text-[#FF4D00] border-[#FF4D00] shadow-[0_0_10px_rgba(255,77,0,0.2)]'
                  : 'bg-white/5 text-white/60 border-white/20 hover:text-white'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${syncStatus === 'active' ? 'bg-[#FF4D00]' : 'bg-white/30'}`} />
              <span>{syncStatus === 'active' ? '● STREAM SYNC ACTIVE' : '⏸ STREAM PAUSED (CLICK TO RESUME)'}</span>
            </button>

            <button
              id="btn-audit-spec"
              onClick={handleRunAudit}
              disabled={auditButtonState === 'running'}
              className="w-full py-1.5 px-3 text-[9px] font-mono uppercase tracking-[0.15em] bg-white/5 border border-white/10 text-white/80 hover:text-white hover:border-[#FF4D00] transition-colors cursor-pointer"
            >
              {auditButtonState === 'idle' && '⚡ Run Architectural Spec Audit'}
              {auditButtonState === 'running' && '⏳ Auditing Spec Consistency (1.5s)...'}
              {auditButtonState === 'completed' && '✓ Spec Verification Passed (0 Conflicts)'}
            </button>
          </div>
        </div>

        {/* 2. SIMPLE FORM WITH INPUT FIELD AND SUBMIT BUTTON */}
        <div className="bg-[#111111] border border-white/10 p-4 interactive-hover-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[9px] font-mono font-bold text-[#FF4D00] uppercase tracking-[0.2em]">
              SPEC GENERATOR FORM
            </span>
            <span className="text-[9px] font-mono text-white/40">NEW DOC</span>
          </div>

          <form onSubmit={handleCreateDocumentSubmit} className="space-y-2.5">
            <div>
              <input
                id="input-doc-title"
                type="text"
                value={newDocTitle}
                onChange={(e) => setNewDocTitle(e.target.value)}
                placeholder="e.g. RFC-305: Query Optimizer Spec"
                className="w-full bg-[#161616] border border-white/15 px-3 py-1.5 text-[12px] text-white placeholder:text-white/30 focus:border-[#FF4D00] focus:outline-none transition-colors"
                required
              />
            </div>

            <div className="flex gap-2">
              <select
                value={docTemplateType}
                onChange={(e) => setDocTemplateType(e.target.value)}
                className="flex-1 bg-[#161616] border border-white/15 px-2 py-1.5 text-[10px] font-mono text-white/80 focus:border-[#FF4D00] focus:outline-none"
              >
                <option value="RFC Architecture Spec">RFC Architecture Spec</option>
                <option value="Sprint Retrospective">Sprint Retrospective</option>
                <option value="API Contract Specification">API Contract Specification</option>
                <option value="Incident Post-Mortem">Incident Post-Mortem</option>
              </select>

              <button
                id="btn-submit-create-doc"
                type="submit"
                disabled={isCreatingDoc}
                className="px-3 py-1.5 bg-white text-black text-[10px] font-mono font-bold uppercase tracking-wider hover:bg-[#FF4D00] hover:text-white transition-colors cursor-pointer disabled:opacity-50 interactive-btn shrink-0"
              >
                {isCreatingDoc ? 'Creating...' : 'Submit'}
              </button>
            </div>

            {formFeedback && (
              <div className="text-[10px] font-mono text-[#FF4D00] bg-[#FF4D00]/10 p-1.5 border border-[#FF4D00]/20 animate-fade-in truncate">
                {formFeedback}
              </div>
            )}
          </form>
        </div>

        {/* 3. SLIDER THAT UPDATES DISPLAYED VALUE */}
        <div className="bg-[#111111] border border-white/10 p-4 interactive-hover-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[9px] font-mono font-bold text-[#FF4D00] uppercase tracking-[0.2em]">
              SPEC GRANULARITY SLIDER
            </span>
            <span className="text-[11px] font-mono font-bold text-[#FF4D00] bg-[#FF4D00]/10 px-2 py-0.5 border border-[#FF4D00]/30">
              {specDepth}%
            </span>
          </div>

          <div className="mb-2">
            <input
              id="slider-spec-depth"
              type="range"
              min="10"
              max="100"
              value={specDepth}
              onChange={(e) => setSpecDepth(Number(e.target.value))}
              className="w-full accent-[#FF4D00] cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1 border-t border-white/10 text-center font-mono">
            <div className="p-1 bg-white/[0.02]">
              <span className="text-[8px] uppercase text-white/40 block">Sections</span>
              <span className="text-[11px] font-bold text-white">{Math.round(specDepth / 10)}</span>
            </div>
            <div className="p-1 bg-white/[0.02]">
              <span className="text-[8px] uppercase text-white/40 block">Review</span>
              <span className="text-[11px] font-bold text-white">{Math.round(specDepth * 0.7)}m</span>
            </div>
            <div className="p-1 bg-white/[0.02]">
              <span className="text-[8px] uppercase text-white/40 block">Rigor</span>
              <span className="text-[9px] font-bold text-[#FF4D00] truncate block">
                {specDepth >= 75 ? 'Tier 1' : specDepth >= 45 ? 'Tier 2' : 'Draft'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN TWO-COLUMN GOOGLE DOCS WORKBENCH */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left column: Google Docs List / Drive Explorer (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-[#111111] border border-white/10 p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[9px] font-mono font-bold text-white/60 uppercase tracking-[0.2em]">
                GOOGLE DOCS DIRECTORY ({filteredDocs.length})
              </span>
              <button
                onClick={() => token && fetchLiveDocs(token)}
                className="text-[9px] font-mono text-white/40 hover:text-[#FF4D00] uppercase transition-colors cursor-pointer"
                title="Refresh Documents"
              >
                {isLoadingDocs ? 'Syncing...' : '↻ Refresh'}
              </button>
            </div>

            {/* Search filter input */}
            <div className="relative mb-3">
              <span className="material-symbols-outlined absolute left-2.5 top-2 text-[15px] text-white/30">
                search
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter documents..."
                className="w-full bg-[#161616] border border-white/10 pl-8 pr-3 py-1.5 text-[11px] text-white placeholder:text-white/30 focus:border-[#FF4D00] focus:outline-none"
              />
            </div>

            {/* Document list */}
            <div className="space-y-1.5 max-h-[460px] overflow-y-auto pr-1">
              {filteredDocs.map((doc) => {
                const isSelected = selectedDocId === doc.id;
                return (
                  <div
                    key={doc.id}
                    onClick={() => fetchDocDetail(doc.id)}
                    className={`p-3 border transition-all duration-150 cursor-pointer interactive-btn ${
                      isSelected
                        ? 'bg-white/10 border-[#FF4D00] text-white'
                        : 'bg-white/[0.02] border-white/5 text-white/70 hover:bg-white/5 hover:text-white hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="material-symbols-outlined text-[18px] text-[#4285F4] shrink-0 mt-0.5">
                        description
                      </span>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-[12px] font-medium leading-tight truncate">
                          {doc.name}
                        </h4>
                        <div className="flex items-center justify-between text-[9px] font-mono text-white/40 mt-1">
                          <span>
                            {doc.modifiedTime
                              ? new Date(doc.modifiedTime).toLocaleDateString()
                              : 'Recent'}
                          </span>
                          <span className="text-[#FF4D00] uppercase">
                            {doc.owners?.[0]?.displayName?.split(' ')[0] || 'Team'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {filteredDocs.length === 0 && (
                <div className="text-center py-6 text-[11px] font-mono text-white/40">
                  No matching Google Docs found.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right column: Document Detail & Live Reader (8 Cols) */}
        <div className="lg:col-span-8">
          <div className="bg-[#111111] border border-white/10 p-6 min-h-[560px] flex flex-col justify-between animate-fade-in">
            {isLoadingDetail ? (
              <div className="py-20 text-center font-mono text-[12px] text-[#FF4D00] animate-pulse">
                Fetching document structure from Google Docs API...
              </div>
            ) : selectedDocDetail ? (
              <div className="space-y-5">
                {/* Doc Reader Header */}
                <div className="border-b border-white/10 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-[#4285F4]/10 border border-[#4285F4]/30 shrink-0">
                      <span className="material-symbols-outlined text-[24px] text-[#4285F4]">
                        article
                      </span>
                    </div>
                    <div>
                      <h2 className="text-[18px] font-serif italic text-white leading-tight">
                        {selectedDocDetail.title}
                      </h2>
                      <div className="flex items-center gap-3 text-[9px] font-mono text-white/40 mt-1">
                        <span>ID: {selectedDocDetail.documentId.slice(0, 16)}...</span>
                        <span>•</span>
                        <span className="text-emerald-400">Google Docs Format</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions: Copy Markdown Reference & Open in Google Docs */}
                  <div className="flex items-center gap-2">
                    <button
                      id="btn-copy-doc-ref"
                      onClick={handleCopyDocReference}
                      className="px-3 py-1.5 bg-white/5 border border-white/15 hover:border-[#FF4D00] text-white text-[10px] font-mono uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      {copyButtonText}
                    </button>

                    <a
                      href={`https://docs.google.com/document/d/${selectedDocDetail.documentId}/edit`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-white text-black hover:bg-[#FF4D00] hover:text-white text-[10px] font-mono font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer interactive-btn"
                    >
                      <span>Open in Google Docs</span>
                      <span className="material-symbols-outlined text-[13px]">open_in_new</span>
                    </a>
                  </div>
                </div>

                {/* Rendered Document Body */}
                <div className="bg-[#090909] border border-white/10 p-5 font-mono text-[12px] text-white/80 leading-relaxed max-h-[380px] overflow-y-auto whitespace-pre-wrap selection:bg-[#FF4D00]">
                  {selectedDocDetail.bodyText}
                </div>

                {/* Safe Append Form with Confirmation Dialog */}
                <div className="pt-4 border-t border-white/10">
                  <div className="text-[9px] font-mono font-bold text-[#FF4D00] uppercase tracking-[0.2em] mb-2">
                    APPEND ENGINEERING UPDATE TO THIS GOOGLE DOC
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={noteToAppend}
                      onChange={(e) => setNoteToAppend(e.target.value)}
                      placeholder="Add architectural decision, benchmark result, or commit ref..."
                      className="flex-1 bg-[#161616] border border-white/15 px-3 py-2 text-[12px] text-white placeholder:text-white/30 focus:border-[#FF4D00] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (noteToAppend.trim()) setShowConfirmModal(true);
                      }}
                      disabled={!noteToAppend.trim() || isAppending}
                      className="px-4 py-2 bg-white/10 hover:bg-[#FF4D00] hover:text-white border border-white/20 text-white text-[10px] font-mono uppercase font-bold tracking-wider transition-colors cursor-pointer disabled:opacity-40"
                    >
                      {isAppending ? 'Writing...' : '+ Append Section'}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-20 text-center text-white/40 font-mono text-[12px]">
                Select a Google Doc from the directory to inspect its contents.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation Modal for Google Doc Mutation (Mandatory Safety Rule) */}
      {showConfirmModal && (
        <div
          className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in"
          onClick={() => setShowConfirmModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0E0E0E] border border-white/15 max-w-md w-full p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center gap-2 text-[#FF4D00]">
              <span className="material-symbols-outlined text-[20px]">warning</span>
              <h3 className="text-[12px] font-mono font-bold uppercase tracking-[0.2em]">
                Confirm Google Doc Mutation
              </h3>
            </div>
            <p className="text-[13px] text-white/80 leading-relaxed">
              Are you sure you want to append this section to &ldquo;
              <span className="text-white font-bold">{selectedDocDetail?.title}</span>&rdquo; in
              Google Docs?
            </p>
            <div className="p-3 bg-white/5 border border-white/10 font-mono text-[11px] text-white/70 italic">
              &ldquo;{noteToAppend}&rdquo;
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2 text-[10px] font-mono uppercase text-white/50 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleAppendConfirm}
                className="px-4 py-2 text-[10px] font-mono font-bold uppercase bg-[#FF4D00] text-white hover:bg-[#ff6524] cursor-pointer"
              >
                Confirm & Append
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
