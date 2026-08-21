import React, { useState } from 'react';

export const SettingsView: React.FC = () => {
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [slackSync, setSlackSync] = useState(true);
  const [autoSaveDrafts, setAutoSaveDrafts] = useState(true);
  const [savedToast, setSavedToast] = useState(false);

  const handleSave = () => {
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  return (
    <main
      id="settings-canvas"
      className="max-w-[900px] mx-auto px-4 md:px-8 py-6 font-sans min-h-screen relative"
    >
      {savedToast && (
        <div className="fixed bottom-8 right-8 z-50 bg-[#111111] border border-[#FF4D00] text-white px-5 py-3 shadow-2xl flex items-center gap-3 text-[11px] font-mono uppercase tracking-wider">
          <span className="w-2 h-2 bg-[#FF4D00]" />
          <span>Preferences updated successfully</span>
        </div>
      )}

      <div className="mb-8 pb-4 border-b border-white/10">
        <div className="text-[10px] font-mono font-bold text-[#FF4D00] uppercase tracking-[0.25em] mb-1">
          SYSTEM CONFIGURATION
        </div>
        <h1 className="text-[28px] md:text-[34px] font-serif italic text-white tracking-tight">Workspace Settings</h1>
        <p className="text-[12px] text-white/50 font-mono uppercase tracking-wider mt-1">
          Manage system preferences, notifications, and webhook integrations.
        </p>
      </div>

      <div className="space-y-6">
        {/* Notifications */}
        <section className="bg-[#111111] border border-white/10 p-6">
          <div className="text-[9px] font-mono font-bold text-[#FF4D00] uppercase tracking-[0.25em] mb-4">
            NOTIFICATION PREFERENCES
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[13px] text-white font-medium">Email Alerts</div>
                <div className="text-[11px] text-white/40 font-mono mt-0.5">
                  Receive daily summaries of mentions and assigned tasks
                </div>
              </div>
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={() => setEmailAlerts(!emailAlerts)}
                className="h-4 w-4 accent-[#FF4D00] bg-[#111111] border border-white/20 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between border-t border-white/5 pt-4">
              <div>
                <div className="text-[13px] text-white font-medium">Slack Live Feed</div>
                <div className="text-[11px] text-white/40 font-mono mt-0.5">
                  Broadcast high-priority bugs and deployments to #eng-alerts
                </div>
              </div>
              <input
                type="checkbox"
                checked={slackSync}
                onChange={() => setSlackSync(!slackSync)}
                className="h-4 w-4 accent-[#FF4D00] bg-[#111111] border border-white/20 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between border-t border-white/5 pt-4">
              <div>
                <div className="text-[13px] text-white font-medium">Auto-Save Task Drafts</div>
                <div className="text-[11px] text-white/40 font-mono mt-0.5">
                  Persist in-flight comment drafts locally
                </div>
              </div>
              <input
                type="checkbox"
                checked={autoSaveDrafts}
                onChange={() => setAutoSaveDrafts(!autoSaveDrafts)}
                className="h-4 w-4 accent-[#FF4D00] bg-[#111111] border border-white/20 cursor-pointer"
              />
            </div>
          </div>
        </section>

        {/* Integration Credentials */}
        <section className="bg-[#111111] border border-white/10 p-6">
          <div className="text-[9px] font-mono font-bold text-[#FF4D00] uppercase tracking-[0.25em] mb-2">
            CONNECTED REPOSITORIES
          </div>
          <p className="text-[12px] text-white/60 mb-4">
            GitHub organization webhook synced with 8 active microservice repositories.
          </p>
          <div className="flex items-center justify-between p-3.5 bg-white/[0.02] border border-white/10">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 bg-[#22C55E]" />
              <span className="font-mono text-[12px] text-white">org: github.com/taskflow-core</span>
            </div>
            <span className="text-[9px] font-mono text-[#22C55E] bg-[#22C55E]/10 px-2 py-0.5 border border-[#22C55E]/30 uppercase font-bold tracking-wider">
              Active Sync
            </span>
          </div>
        </section>

        <div className="flex justify-end pt-2">
          <button
            onClick={handleSave}
            className="px-6 py-2.5 bg-white text-black font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-[#FF4D00] hover:text-white transition-colors cursor-pointer"
          >
            Save Changes
          </button>
        </div>
      </div>
    </main>
  );
};

