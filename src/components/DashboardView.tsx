import React from 'react';
import { Project, ActivityEvent, Task, ViewTab } from '../types';

interface DashboardViewProps {
  projects: Project[];
  activities: ActivityEvent[];
  tasks: Task[];
  onSelectProject: (projectId: string) => void;
  onSelectTask: (taskId: string) => void;
  onNavigateTab: (tab: ViewTab) => void;
  onExport: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  projects,
  activities,
  tasks,
  onSelectProject,
  onSelectTask,
  onNavigateTab,
  onExport,
}) => {
  const openBugsCount = tasks.filter(
    (t) => t.labels.includes('bug') || t.priority === 'High'
  ).length;

  // Interactive UI states
  const [streamActive, setStreamActive] = React.useState(true);
  const [pulseAuditState, setPulseAuditState] = React.useState<'idle' | 'running' | 'done'>('idle');
  const [velocityTarget, setVelocityTarget] = React.useState(85);
  const [quickTaskTitle, setQuickTaskTitle] = React.useState('');
  const [quickTaskFeedback, setQuickTaskFeedback] = React.useState<string | null>(null);

  const handleToggleStream = () => {
    setStreamActive((prev) => !prev);
  };

  const handleRunPulseAudit = () => {
    setPulseAuditState('running');
    setTimeout(() => {
      setPulseAuditState('done');
      setTimeout(() => setPulseAuditState('idle'), 3000);
    }, 1800);
  };

  const handleQuickTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickTaskTitle.trim()) return;
    setQuickTaskFeedback(`Dispatched "${quickTaskTitle.trim()}" to queue ✓`);
    setQuickTaskTitle('');
    setTimeout(() => setQuickTaskFeedback(null), 3500);
  };

  return (
    <main
      id="dashboard-canvas"
      className="p-4 md:p-8 max-w-[1400px] mx-auto w-full flex flex-col gap-6 font-sans relative animate-fade-in"
    >
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 pb-4 border-b border-white/10">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#FF4D00] mb-1 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-[#FF4D00]" />
            <span>EXECUTIVE METRICS // 01</span>
          </div>
          <h2 className="text-[32px] md:text-[40px] leading-tight font-serif italic text-[#F0F0F0] font-normal tracking-tight">
            Engineering Overview
          </h2>
          <p className="text-[13px] text-white/50 mt-1 max-w-xl">
            Real-time telemetry and sprint burn-down metrics across core development streams.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <button
            id="btn-nav-docs-shortcut"
            onClick={() => onNavigateTab('docs')}
            className="bg-[#4285F4]/15 border border-[#4285F4]/40 text-white text-[10px] uppercase tracking-[0.2em] font-semibold px-3.5 py-2 hover:bg-[#4285F4] hover:text-white transition-colors duration-150 flex items-center gap-1.5 cursor-pointer interactive-btn"
          >
            <span className="material-symbols-outlined text-[14px] text-[#4285F4] group-hover:text-white">
              article
            </span>
            <span>Google Docs Hub</span>
          </button>
          <button
            id="btn-filter-sprint"
            onClick={() => onNavigateTab('sprints')}
            className="bg-transparent border border-white/20 text-white text-[10px] uppercase tracking-[0.2em] font-semibold px-3.5 py-2 hover:bg-white hover:text-black transition-colors duration-150 flex items-center gap-1.5 cursor-pointer interactive-btn"
          >
            <span className="material-symbols-outlined text-[14px]">calendar_today</span>
            <span>Sprint 42</span>
          </button>
          <button
            id="btn-export-metrics"
            onClick={onExport}
            className="bg-white text-black text-[10px] uppercase tracking-[0.2em] font-bold px-3.5 py-2 hover:bg-[#FF4D00] hover:text-white transition-colors duration-150 cursor-pointer shadow-sm interactive-btn active:scale-95"
          >
            Export
          </button>
        </div>
      </div>

      {/* Interactive Telemetry & Controls Ribbon */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Interactive Button that changes text */}
        <div className="bg-[#111111] border border-white/10 p-4 interactive-hover-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[9px] font-mono font-bold text-[#FF4D00] uppercase tracking-[0.2em]">
                LIVE STREAM TOGGLE
              </span>
              <span className={`w-2 h-2 rounded-full ${streamActive ? 'bg-[#22C55E] animate-ping' : 'bg-white/30'}`} />
            </div>
            <p className="text-[11px] text-white/60 mb-3">
              Interactive stream status toggle with dynamic feedback.
            </p>
          </div>
          <div className="space-y-2">
            <button
              id="btn-dashboard-stream-toggle"
              onClick={handleToggleStream}
              className={`w-full py-2 px-3 text-[10px] font-mono font-bold uppercase tracking-wider border cursor-pointer interactive-btn transition-colors flex items-center justify-center gap-2 ${
                streamActive
                  ? 'bg-[#22C55E]/15 text-[#22C55E] border-[#22C55E]/40'
                  : 'bg-white/5 text-white/50 border-white/15 hover:text-white'
              }`}
            >
              <span>{streamActive ? '● STREAM ACTIVE (CLICK TO PAUSE)' : '⏸ STREAM PAUSED (CLICK TO RESUME)'}</span>
            </button>
            <button
              id="btn-dashboard-pulse-audit"
              onClick={handleRunPulseAudit}
              disabled={pulseAuditState === 'running'}
              className="w-full py-1.5 px-2 text-[9px] font-mono uppercase bg-white/5 border border-white/10 text-white/70 hover:border-[#FF4D00] hover:text-white transition-colors cursor-pointer"
            >
              {pulseAuditState === 'idle' && '⚡ Run Cluster Diagnostics'}
              {pulseAuditState === 'running' && '⏳ Running Node Verification (1.8s)...'}
              {pulseAuditState === 'done' && '✓ All Nodes Healthy (0 Errors)'}
            </button>
          </div>
        </div>

        {/* Interactive Simple Form with Input and Submit Button */}
        <div className="bg-[#111111] border border-white/10 p-4 interactive-hover-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[9px] font-mono font-bold text-[#FF4D00] uppercase tracking-[0.2em]">
                QUICK DISPATCH FORM
              </span>
              <span className="material-symbols-outlined text-[15px] text-white/40">send</span>
            </div>
            <p className="text-[11px] text-white/60 mb-2">
              Dispatch rapid engineering action directly to queue.
            </p>
          </div>
          <form onSubmit={handleQuickTaskSubmit} className="space-y-2">
            <div className="flex gap-2">
              <input
                id="input-quick-dispatch"
                type="text"
                value={quickTaskTitle}
                onChange={(e) => setQuickTaskTitle(e.target.value)}
                placeholder="e.g. Audit TLS certificates"
                className="flex-1 bg-[#161616] border border-white/15 px-3 py-1.5 text-[11px] text-white placeholder:text-white/30 focus:border-[#FF4D00] focus:outline-none"
                required
              />
              <button
                id="btn-submit-quick-dispatch"
                type="submit"
                className="px-3 py-1.5 bg-white text-black text-[10px] font-mono font-bold uppercase hover:bg-[#FF4D00] hover:text-white transition-colors cursor-pointer interactive-btn shrink-0"
              >
                Dispatch
              </button>
            </div>
            {quickTaskFeedback && (
              <div className="text-[9px] font-mono text-[#22C55E] bg-[#22C55E]/10 p-1 border border-[#22C55E]/20 animate-fade-in truncate">
                {quickTaskFeedback}
              </div>
            )}
          </form>
        </div>

        {/* Interactive Slider that updates displayed value */}
        <div className="bg-[#111111] border border-white/10 p-4 interactive-hover-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[9px] font-mono font-bold text-[#FF4D00] uppercase tracking-[0.2em]">
                VELOCITY TARGET SLIDER
              </span>
              <span className="text-[11px] font-mono font-bold text-[#FF4D00] bg-[#FF4D00]/10 px-2 py-0.5 border border-[#FF4D00]/30">
                {velocityTarget} PTS
              </span>
            </div>
            <input
              id="slider-velocity-target"
              type="range"
              min="20"
              max="150"
              value={velocityTarget}
              onChange={(e) => setVelocityTarget(Number(e.target.value))}
              className="w-full accent-[#FF4D00] cursor-pointer mb-2"
            />
          </div>
          <div className="grid grid-cols-3 gap-1 pt-2 border-t border-white/10 text-center font-mono">
            <div className="p-1 bg-white/[0.02]">
              <span className="text-[8px] uppercase text-white/40 block">Capacity</span>
              <span className="text-[10px] font-bold text-white">{Math.round(velocityTarget * 1.2)}h</span>
            </div>
            <div className="p-1 bg-white/[0.02]">
              <span className="text-[8px] uppercase text-white/40 block">Est. Burn</span>
              <span className="text-[10px] font-bold text-white">{Math.round(velocityTarget / 14)}d</span>
            </div>
            <div className="p-1 bg-white/[0.02]">
              <span className="text-[8px] uppercase text-white/40 block">Buffer</span>
              <span className="text-[10px] font-bold text-[#22C55E]">+{Math.max(0, velocityTarget - 80)}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Bento Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Metric Card 1: Velocity */}
        <div
          id="metric-card-velocity"
          className="bg-[#111111] border border-white/10 p-5 flex flex-col relative overflow-hidden group hover:border-white/25 transition-all"
        >
          <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#FF4D00]" />
          <div className="flex justify-between items-start mb-6 relative z-10">
            <span className="text-[10px] uppercase tracking-[0.25em] font-mono text-white/40">
              Velocity
            </span>
            <span className="material-symbols-outlined text-[18px] text-[#FF4D00]">
              trending_up
            </span>
          </div>
          <div className="mt-auto relative z-10 flex items-baseline gap-2">
            <span className="text-[36px] leading-none font-bold text-white tracking-tight">84</span>
            <span className="font-mono text-[11px] text-[#22C55E] flex items-center gap-0.5">
              <span className="material-symbols-outlined text-[12px]">arrow_upward</span> +12%
            </span>
          </div>
          <p className="text-[12px] text-white/40 mt-1 relative z-10 font-mono">
            Story points completed
          </p>
        </div>

        {/* Metric Card 2: Open Bugs */}
        <div
          id="metric-card-open-bugs"
          className="bg-[#111111] border border-white/10 p-5 flex flex-col relative overflow-hidden group hover:border-white/25 transition-all"
        >
          <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/20" />
          <div className="flex justify-between items-start mb-6 relative z-10">
            <span className="text-[10px] uppercase tracking-[0.25em] font-mono text-white/40">
              Critical Issues
            </span>
            <span className="material-symbols-outlined text-[18px] text-[#FF4D00]">
              bug_report
            </span>
          </div>
          <div className="mt-auto relative z-10 flex items-baseline gap-2">
            <span className="text-[36px] leading-none font-bold text-white tracking-tight">
              {openBugsCount || 12}
            </span>
            <span className="font-mono text-[11px] text-[#FF4D00] flex items-center gap-0.5">
              <span className="material-symbols-outlined text-[12px]">arrow_upward</span> +3
            </span>
          </div>
          <p className="text-[12px] text-white/40 mt-1 relative z-10 font-mono">
            Across 4 project nodes
          </p>
        </div>

        {/* Metric Card 3: PRs Pending */}
        <div
          id="metric-card-prs-pending"
          className="bg-[#111111] border border-white/10 p-5 flex flex-col relative overflow-hidden group hover:border-white/25 transition-all"
        >
          <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/20" />
          <div className="flex justify-between items-start mb-6 relative z-10">
            <span className="text-[10px] uppercase tracking-[0.25em] font-mono text-white/40">
              PRs Pending
            </span>
            <span className="material-symbols-outlined text-[18px] text-[#F59E0B]">
              merge_type
            </span>
          </div>
          <div className="mt-auto relative z-10 flex items-baseline gap-2">
            <span className="text-[36px] leading-none font-bold text-white tracking-tight">28</span>
            <span className="font-mono text-[11px] text-white/40">
              Avg 4.2h
            </span>
          </div>
          <p className="text-[12px] text-white/40 mt-1 relative z-10 font-mono">
            Awaiting architectural review
          </p>
        </div>

        {/* Metric Card 4: Deployments */}
        <div
          id="metric-card-deployments"
          className="bg-[#111111] border border-white/10 p-5 flex flex-col relative overflow-hidden group hover:border-white/25 transition-all"
        >
          <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/20" />
          <div className="flex justify-between items-start mb-6 relative z-10">
            <span className="text-[10px] uppercase tracking-[0.25em] font-mono text-white/40">
              Deployments
            </span>
            <span className="material-symbols-outlined text-[18px] text-[#22C55E]">
              cloud_done
            </span>
          </div>
          <div className="mt-auto relative z-10 flex items-baseline gap-2">
            <span className="text-[36px] leading-none font-bold text-white tracking-tight">143</span>
            <span className="font-mono text-[11px] text-[#22C55E]">100% SLA</span>
          </div>
          <p className="text-[12px] text-white/40 mt-1 relative z-10 font-mono">
            Successful this cycle
          </p>
        </div>
      </div>

      {/* Main Grid: Active Projects & Recent Activity */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Active Projects Panel (Span 8) */}
        <div
          id="panel-active-projects"
          className="xl:col-span-8 bg-[#111111] border border-white/10 overflow-hidden flex flex-col"
        >
          <div className="p-4 border-b border-white/10 flex justify-between items-center bg-[#0D0D0D]">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#FF4D00]" />
              <h3 className="text-[11px] uppercase tracking-[0.2em] text-white font-bold">
                Active Projects & Pipelines
              </h3>
            </div>
            <button
              id="btn-view-all-projects"
              onClick={() => onNavigateTab('backlog')}
              className="text-white/40 hover:text-white font-mono text-[10px] uppercase tracking-[0.15em] flex items-center gap-1 transition-colors cursor-pointer"
            >
              <span>View All</span>
              <span className="material-symbols-outlined text-[12px]">arrow_forward</span>
            </button>
          </div>

          <div className="flex flex-col divide-y divide-white/5">
            {projects.map((proj) => {
              const progressPct =
                proj.totalTasks > 0
                  ? Math.round((proj.completedTasks / proj.totalTasks) * 100)
                  : 0;

              return (
                <div
                  key={proj.id}
                  id={`project-item-${proj.id}`}
                  onClick={() => onSelectProject(proj.id)}
                  className="p-4 hover:bg-white/[0.02] transition-colors group flex flex-col sm:flex-row items-start sm:items-center gap-4 cursor-pointer"
                >
                  <div className="w-9 h-9 bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0 text-white/70 group-hover:text-white group-hover:border-[#FF4D00] transition-colors">
                    <span className="material-symbols-outlined text-[18px]">{proj.icon}</span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="text-[13px] font-medium text-white tracking-wide truncate group-hover:text-[#FF4D00] transition-colors">
                        {proj.name}
                      </h4>
                      <div className="flex items-center gap-2 shrink-0 ml-2">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            proj.status === 'On Track'
                              ? 'bg-[#22C55E]'
                              : proj.status === 'At Risk'
                              ? 'bg-[#FF4D00]'
                              : 'bg-white/40'
                          }`}
                        />
                        <span className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                          {proj.status}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-white/40 font-mono text-[11px]">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[13px]">schedule</span>{' '}
                        {proj.dueDate}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[13px]">task_alt</span>{' '}
                        {proj.completedTasks}/{proj.totalTasks} Tasks
                      </span>
                    </div>
                  </div>

                  <div className="w-full sm:w-28 shrink-0">
                    <div className="flex justify-between font-mono text-[9px] text-white/40 mb-1">
                      <span>PROGRESS</span>
                      <span>{progressPct}%</span>
                    </div>
                    <div className="w-full bg-white/5 h-1 overflow-hidden">
                      <div
                        className="h-full bg-[#FF4D00] transition-all duration-300"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Activity Panel (Span 4) */}
        <div
          id="panel-recent-activity"
          className="xl:col-span-4 bg-[#111111] border border-white/10 overflow-hidden flex flex-col h-[480px]"
        >
          <div className="p-4 border-b border-white/10 flex justify-between items-center bg-[#0D0D0D]">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#FF4D00]" />
              <h3 className="text-[11px] uppercase tracking-[0.2em] text-white font-bold">
                Live Activity Log
              </h3>
            </div>
            <button
              id="btn-more-activity"
              onClick={() => onNavigateTab('activity')}
              className="text-white/40 hover:text-white transition-colors p-1 cursor-pointer"
              title="Open full activity feed"
            >
              <span className="material-symbols-outlined text-[16px]">more_horiz</span>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 font-sans">
            {/* Activity 1: Commit */}
            <div className="flex gap-3 relative">
              <div className="absolute left-[9px] top-5 bottom-[-16px] w-[1px] bg-white/10" />
              <div className="w-5 h-5 bg-[#0A0A0A] border border-white/20 flex items-center justify-center shrink-0 z-10 text-white/70 mt-0.5">
                <span className="material-symbols-outlined text-[11px]">commit</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[12px] text-white/90">
                  <span className="font-medium text-white">Sarah Chen</span> pushed to{' '}
                  <span className="font-mono text-[10px] text-[#FF4D00] bg-white/5 border border-white/10 px-1 py-0.5">
                    main
                  </span>
                </p>
                <p className="text-[11px] text-white/50 mt-0.5">
                  Merge pull request #452 from feature/auth-update
                </p>
                <p className="font-mono text-[9px] text-white/30 mt-0.5 uppercase tracking-wider">
                  10 mins ago
                </p>
              </div>
            </div>

            {/* Activity 2: Bug */}
            <div className="flex gap-3 relative">
              <div className="absolute left-[9px] top-5 bottom-[-16px] w-[1px] bg-white/10" />
              <div className="w-5 h-5 bg-[#FF4D00]/10 border border-[#FF4D00]/40 flex items-center justify-center shrink-0 z-10 text-[#FF4D00] mt-0.5">
                <span className="material-symbols-outlined text-[11px]">bug_report</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[12px] text-white/90">
                  <span className="font-medium text-white">System</span> flagged alert
                </p>
                <p
                  onClick={() => onSelectTask('TSK-895')}
                  className="text-[11px] text-white/70 mt-1 font-mono bg-white/5 border border-white/10 p-1.5 inline-block hover:border-[#FF4D00] cursor-pointer"
                >
                  ISSUE-892: High latency on /v1/transactions
                </p>
                <p className="font-mono text-[9px] text-white/30 mt-0.5 uppercase tracking-wider">
                  1 hour ago
                </p>
              </div>
            </div>

            {/* Activity 3: Task Done */}
            <div className="flex gap-3 relative">
              <div className="absolute left-[9px] top-5 bottom-[-16px] w-[1px] bg-white/10" />
              <div className="w-5 h-5 bg-[#22C55E]/10 border border-[#22C55E]/40 flex items-center justify-center shrink-0 z-10 text-[#22C55E] mt-0.5">
                <span className="material-symbols-outlined text-[11px]">task_alt</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[12px] text-white/90">
                  <span className="font-medium text-white">Mike Ross</span> marked completed
                </p>
                <p className="text-[11px] text-white/40 mt-0.5 line-through">
                  Update Redis caching layer
                </p>
                <p className="font-mono text-[9px] text-white/30 mt-0.5 uppercase tracking-wider">
                  3 hours ago
                </p>
              </div>
            </div>

            {/* Activity 4: Forum comment */}
            <div className="flex gap-3 relative">
              <div className="w-5 h-5 bg-[#0A0A0A] border border-white/20 flex items-center justify-center shrink-0 z-10 text-white/70 mt-0.5">
                <span className="material-symbols-outlined text-[11px]">forum</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[12px] text-white/90">
                  <span className="font-medium text-white">Alex Kim</span> commented on PR-450
                </p>
                <div className="text-[11px] text-white/60 mt-1 bg-white/5 border-l-2 border-l-[#FF4D00] p-2 italic">
                  &ldquo;Looks good to me, but we should add a test for the edge case discussed yesterday.&rdquo;
                </div>
                <p className="font-mono text-[9px] text-white/30 mt-1 uppercase tracking-wider">Yesterday</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

