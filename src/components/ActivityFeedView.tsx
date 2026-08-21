import React, { useState } from 'react';
import { ActivityEvent, User } from '../types';

interface ActivityFeedViewProps {
  activities: ActivityEvent[];
  onSelectTask: (taskId: string) => void;
  onSelectProject?: (projectId: string) => void;
}

export const ActivityFeedView: React.FC<ActivityFeedViewProps> = ({
  activities,
  onSelectTask,
  onSelectProject,
}) => {
  const [filterType, setFilterType] = useState<string>('All');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [showEarlier, setShowEarlier] = useState(false);

  const filteredActivities = activities.filter((act) => {
    if (filterType === 'All') return true;
    if (filterType === 'Comments' && act.type === 'comment') return true;
    if (filterType === 'Status Changes' && act.type === 'status_change') return true;
    if (filterType === 'Tasks' && act.type === 'task_created') return true;
    if (filterType === 'PRs' && act.type === 'pr_merged') return true;
    return true;
  });

  const todayActivities = filteredActivities.filter((a) => a.dateGroup === 'Today');
  const yesterdayActivities = filteredActivities.filter((a) => a.dateGroup === 'Yesterday');
  const earlierActivities = [
    {
      id: 'act-earlier-1',
      dateGroup: 'Earlier' as const,
      type: 'commit' as const,
      author: {
        id: 'user-alex',
        name: 'Alex Chen',
        avatar:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuDCm_ZQGMl6sUA0PWRNj8dIGa7c4wu9eHhHg3mr83O_FA27Kn8v3x-5I__K0RP8jlhkzTsPgX3YqRrCDGZzyXPxmuNJqwvkTj_fKxZ8yuFCjhKgbNIske1f9lmgg1QXa-cUEPCZYh6oRQ28irSJb2teZIzus-VsezD7lSTQ2kaQdVmFnkk4TAZt3pi9KXZIWuJyrZ5DJJdAfrCyiAPxmXzVtQna-GuOO76By8b6cnR67M-lx_xQ3IWFKw',
        initials: 'AC',
        role: 'Senior Backend Engineer',
      },
      targetTitle: 'Bump dependencies to latest minor versions',
      timestamp: 'Oct 18, 2023',
      timeAgo: '3 days ago',
      extraInfo: '45 files changed, +1,280 -420 lines',
    },
    {
      id: 'act-earlier-2',
      dateGroup: 'Earlier' as const,
      type: 'task_created' as const,
      author: {
        id: 'user-sarahc',
        name: 'Sarah Connor',
        avatar:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuDcB6aSSCDtVkS1oVrVa1HCQIfdvhKhmHn0g0PF_fM6WhKGVMP2mcKTYcKwxfM3f1pqgcV4NqRvdQc1s21hUXv8plvQwn0R2Zu6ttfMIIB9trq8_E8h04stH62d6hfs9jAfR3RhNCKN1Hh0hlYP1lSPMsewHDWlSiei82x1PuQDMO886_idC94OTyTKamWbWP48fcqTtIlUD0qNgep0Qb_zMeTniwOGSnxepImaFfejOZcspQtaRY1aVA',
        initials: 'SC',
        role: 'Tech Lead / Architect',
      },
      targetId: 'TSK-842',
      targetTitle: 'Implement OAuth2 Authentication Flow',
      projectName: 'Security & IAM',
      priority: 'High' as const,
      timestamp: 'Oct 17, 2023',
      timeAgo: '4 days ago',
    },
  ];

  return (
    <main
      id="activity-feed-canvas"
      className="min-h-screen pb-12 flex justify-center font-sans"
    >
      <div className="w-full max-w-[900px] px-4 md:px-8 py-6">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#FF4D00] mb-1">
              SYSTEM STREAM
            </div>
            <h1 className="text-[28px] md:text-[34px] font-serif italic text-white tracking-tight">
              Activity Feed
            </h1>
          </div>

          {/* Filter button */}
          <div className="relative">
            <button
              id="btn-filter-activity"
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className={`flex items-center gap-1.5 px-3 py-1.5 border text-[10px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                filterType !== 'All'
                  ? 'bg-[#FF4D00] text-white border-[#FF4D00]'
                  : 'bg-white/5 border-white/20 text-white/70 hover:text-white hover:border-white'
              }`}
            >
              <span className="material-symbols-outlined text-[14px]">filter_list</span>
              <span>{filterType === 'All' ? 'Filter' : filterType}</span>
            </button>

            {isFilterOpen && (
              <div className="absolute right-0 top-9 z-30 w-44 bg-[#141414] border border-white/10 shadow-2xl py-1">
                {['All', 'Comments', 'Status Changes', 'Tasks', 'PRs'].map((f) => (
                  <button
                    key={f}
                    onClick={() => {
                      setFilterType(f);
                      setIsFilterOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-[11px] font-mono uppercase hover:bg-white/5 flex items-center justify-between cursor-pointer ${
                      filterType === f ? 'text-[#FF4D00] font-bold' : 'text-white/70'
                    }`}
                  >
                    <span>{f}</span>
                    {filterType === f && (
                      <span className="material-symbols-outlined text-[14px] text-[#FF4D00]">
                        check
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Timeline Container */}
        <div className="relative pl-6 md:pl-8">
          {/* Vertical Track line */}
          <div className="absolute left-[15px] md:left-[19px] top-4 bottom-0 w-px bg-white/10" />

          {/* TODAY SECTION */}
          {todayActivities.length > 0 && (
            <>
              {/* Day Separator: Today */}
              <div className="relative flex items-center gap-3 mb-6 mt-4">
                <div className="w-2 h-2 bg-[#FF4D00] z-10 -ml-[20px] md:-ml-[24px]" />
                <span className="text-[10px] font-mono tracking-[0.2em] font-bold text-[#FF4D00] uppercase">
                  Today
                </span>
              </div>

              {/* Event 1: Comment */}
              <div className="relative flex gap-4 mb-8 group">
                <div className="w-7 h-7 bg-[#111111] border border-white/20 overflow-hidden shrink-0 z-10 -ml-[31px] md:-ml-[35px]">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuACShRCwSlXFzQFD0XuJnfs-cCDb0Dq0Fdag1dV0NIKqpYQXElK7k94dmZyRx5aUE128R4fXHH1nnpd-6X0GDMtb_kJDQ9hkkrRPehEOtIctonvV0rFozRYS108Lyhcnxk4roH-j0k7-E0oXh9yxdvlVmEKdPE4vy8Po-5VRTTVcjZyEcvJvMpNL7z-F5wIFVeYUjbUBleM0J61rnoI0P-mgVq_iKB-Sjr3yQZWVwfIBrR0iiZ7Z_hHYQ"
                    alt="Sarah Chen"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1 min-w-0 pb-5 border-b border-white/5">
                  <div className="flex justify-between items-baseline mb-1">
                    <p className="text-[13px] text-white/60">
                      <span className="font-bold text-white">Sarah Chen</span> commented on
                      <button
                        onClick={() => onSelectTask('TSK-892')}
                        className="text-white hover:text-[#FF4D00] font-medium ml-1 cursor-pointer transition-colors"
                      >
                        TSK-892: Implement WebSocket Layer
                      </button>
                    </p>
                    <span className="font-mono text-[10px] text-white/40 shrink-0 ml-2">
                      10:42 AM
                    </span>
                  </div>
                  {/* Comment Card */}
                  <div className="bg-[#111111] border border-white/10 p-3.5 mt-2 transition-colors hover:border-white/20">
                    <p className="text-[13px] leading-relaxed text-white/80">
                      I&apos;ve pushed the initial draft for the connection manager. It handles
                      auto-reconnection with exponential backoff now. We should review the payload
                      structure before merging into main.
                    </p>
                  </div>
                </div>
              </div>

              {/* Event 2: Status Change */}
              <div className="relative flex gap-4 mb-8 group">
                <div className="w-7 h-7 bg-[#111111] border border-white/20 overflow-hidden shrink-0 z-10 -ml-[31px] md:-ml-[35px]">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDp_qc2FwOOSACcd_2cBaBG2OPjY-6PU1Bb9Kjoe9LezxaF92vGjCvU1ee3Rxq9_rOAhgkphbwVd4L6lffWlzGlroIfzdLIe8fvQAXQ5f6XgSaVu0DUU0dY3NBVG1GZ4OzwNlW-_7Z-a7WitV-PVLS4zHO3a9ya3l8zrNYZfNUIjs1WNezfgFWCW6A32rO9jeotbS1cG_hVmwZsWgmAR1DRzXaeZrNziDo63eDCiMEHvtRxcUasx1G_xw"
                    alt="System Auto-Deploy"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1 min-w-0 pb-5 border-b border-white/5">
                  <div className="flex justify-between items-baseline mb-1">
                    <p className="text-[13px] text-white/60">
                      <span className="font-bold text-white">System Auto-Deploy</span> updated
                      status on
                      <span className="text-white font-medium ml-1">
                        PRJ-44: Q3 Marketing Site
                      </span>
                    </p>
                    <span className="font-mono text-[10px] text-white/40 shrink-0 ml-2">
                      09:15 AM
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="px-2 py-0.5 bg-white/5 border border-white/10 font-mono text-[10px] text-white/80 uppercase">
                      In Progress
                    </span>
                    <span className="material-symbols-outlined text-[14px] text-white/30">
                      arrow_forward
                    </span>
                    <span className="px-2 py-0.5 bg-[#22C55E]/10 border border-[#22C55E]/30 font-mono text-[10px] text-[#22C55E] uppercase font-bold">
                      Deployed
                    </span>
                  </div>
                </div>
              </div>

              {/* Event 3: Task Created */}
              <div className="relative flex gap-4 mb-8 group">
                <div className="w-7 h-7 bg-[#111111] border border-white/20 overflow-hidden shrink-0 z-10 -ml-[31px] md:-ml-[35px]">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLF0AuP0cuvt4lFTesVW4EnZ8Pz7QH3GCPZ9UhN4fvev35z6zphPVYifk8x9c8fdcv6a27j1RjBHk3mW-Fa3cKBJObzWvUUV-_y24nCUmSyVSRb32_bZMc8r60fqF9gDcikRcvdOow5M-aXSEuv5oaqooIIDUpQLVEgJgxv5GvZQhyWfUE83ZCxGBXk0Akb61dECusxHyjvGtQ0xLmMbjD4DRvI-WgmRYCneemBD5oCxmTNLMeYHDbAA"
                    alt="Marcus Vance"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1 min-w-0 pb-5 border-b border-white/5">
                  <div className="flex justify-between items-baseline mb-1">
                    <p className="text-[13px] text-white/60">
                      <span className="font-bold text-white">Marcus Vance</span> created a
                      new task in{' '}
                      <span className="text-white font-medium">Core Infrastructure</span>
                    </p>
                    <span className="font-mono text-[10px] text-white/40 shrink-0 ml-2">
                      08:30 AM
                    </span>
                  </div>
                  {/* Task Snippet */}
                  <div
                    onClick={() => onSelectTask('TSK-895')}
                    className="bg-[#111111] border border-white/10 p-3 mt-2 flex items-center gap-3 hover:border-[#FF4D00] cursor-pointer transition-colors group/item"
                  >
                    <span className="w-1.5 h-1.5 bg-[#FF4D00]" />
                    <span className="text-[13px] text-white/90 group-hover/item:text-white flex-1 truncate font-mono">
                      TSK-895: Audit database index fragmentation
                    </span>
                    <span className="px-2 py-0.5 bg-[#FF4D00]/10 text-[#FF4D00] font-mono text-[10px] border border-[#FF4D00]/30 uppercase">
                      High
                    </span>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* YESTERDAY SECTION */}
          {yesterdayActivities.length > 0 && (
            <>
              {/* Day Separator: Yesterday */}
              <div className="relative flex items-center gap-3 mb-6 mt-8">
                <div className="w-2 h-2 bg-white/40 z-10 -ml-[20px] md:-ml-[24px]" />
                <span className="text-[10px] font-mono tracking-[0.2em] font-bold text-white/40 uppercase">
                  Yesterday
                </span>
              </div>

              {/* Event 4: PR Merged */}
              <div className="relative flex gap-4 mb-8 group">
                <div className="w-7 h-7 bg-[#111111] border border-white/20 flex items-center justify-center shrink-0 z-10 -ml-[31px] md:-ml-[35px]">
                  <span className="material-symbols-outlined text-[14px] text-white/60">
                    merge
                  </span>
                </div>
                <div className="flex-1 min-w-0 pb-5 border-b border-white/5">
                  <div className="flex justify-between items-baseline mb-1">
                    <p className="text-[13px] text-white/60">
                      <span className="font-bold text-white">Elena Rostova</span> merged PR{' '}
                      <span className="font-mono text-[#FF4D00] ml-1">#1024</span>
                    </p>
                    <span className="font-mono text-[10px] text-white/40 shrink-0 ml-2">
                      4:15 PM
                    </span>
                  </div>
                  <p className="text-[13px] text-white/70 mt-1 font-sans">
                    Merged branch <code className="text-white bg-white/5 px-1 py-0.5 border border-white/10 font-mono text-[11px]">feature/auth-v2</code> into <code className="text-white bg-white/5 px-1 py-0.5 border border-white/10 font-mono text-[11px]">main</code>. Closed 3 associated issues.
                  </p>
                </div>
              </div>
            </>
          )}

          {/* EARLIER SECTION (if toggled) */}
          {showEarlier && (
            <>
              <div className="relative flex items-center gap-3 mb-6 mt-8">
                <div className="w-2 h-2 bg-white/40 z-10 -ml-[20px] md:-ml-[24px]" />
                <span className="text-[10px] font-mono tracking-[0.2em] font-bold text-white/40 uppercase">
                  Earlier this month
                </span>
              </div>

              {earlierActivities.map((act) => (
                <div key={act.id} className="relative flex gap-4 mb-8 group">
                  <div className="w-7 h-7 bg-[#111111] border border-white/20 overflow-hidden shrink-0 z-10 -ml-[31px] md:-ml-[35px]">
                    <img
                      src={act.author.avatar}
                      alt={act.author.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1 min-w-0 pb-5 border-b border-white/5">
                    <div className="flex justify-between items-baseline mb-1">
                      <p className="text-[13px] text-white/60">
                        <span className="font-bold text-white">{act.author.name}</span>{' '}
                        {act.type === 'commit' ? 'committed' : 'created task'}{' '}
                        <span className="text-white font-medium">{act.targetTitle}</span>
                      </p>
                      <span className="font-mono text-[10px] text-white/40">{act.timestamp}</span>
                    </div>
                    {act.extraInfo && (
                      <p className="text-[12px] text-white/50 mt-1 font-mono">
                        {act.extraInfo}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Load More Button */}
        <div className="flex justify-center mt-6 border-t border-white/10 pt-6">
          <button
            id="btn-load-earlier-activity"
            onClick={() => setShowEarlier(!showEarlier)}
            className="bg-transparent border border-white/20 text-white text-[10px] uppercase font-bold tracking-[0.2em] px-6 py-2.5 hover:bg-white hover:text-black transition-all cursor-pointer"
          >
            {showEarlier ? 'Show Less' : 'Load Earlier Activity'}
          </button>
        </div>
      </div>
    </main>
  );
};

