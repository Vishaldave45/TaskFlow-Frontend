import React from 'react';
import { ViewTab } from '../types';

interface SideNavBarProps {
  currentTab: ViewTab;
  onSelectTab: (tab: ViewTab) => void;
  onOpenNewProject: () => void;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const SideNavBar: React.FC<SideNavBarProps> = ({
  currentTab,
  onSelectTab,
  onOpenNewProject,
  isMobileOpen = false,
  onCloseMobile,
}) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'folder', code: '01' },
    { id: 'backlog', label: 'Backlog', icon: 'checklist', code: '02' },
    { id: 'docs', label: 'Google Docs', icon: 'article', code: '03' },
    { id: 'my-work', label: 'My Work', icon: 'person', code: '04' },
    { id: 'activity', label: 'Activity', icon: 'rss_feed', code: '05' },
  ];

  const handleNavClick = (tabId: string) => {
    onSelectTab(tabId as ViewTab);
    if (onCloseMobile) {
      onCloseMobile();
    }
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          id="mobile-nav-backdrop"
          className="fixed inset-0 bg-black/80 z-30 md:hidden backdrop-blur-xs transition-opacity"
          onClick={onCloseMobile}
        />
      )}

      <nav
        id="side-nav-bar"
        className={`bg-[#0A0A0A] text-[#F0F0F0] font-sans w-[240px] h-screen fixed left-0 top-0 border-r border-white/10 flex flex-col py-5 px-3 z-40 transition-transform duration-200 ease-in-out ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Header with Geometric Diamond Emblem */}
        <div className="px-2 mb-8 mt-1 flex items-center gap-3.5">
          <div className="w-7 h-7 bg-white rotate-45 flex items-center justify-center shrink-0 shadow-sm">
            <div className="w-2.5 h-2.5 bg-black -rotate-45"></div>
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-[14px] leading-tight font-light uppercase tracking-[0.25em] text-[#F0F0F0] truncate">
              TaskFlow
            </h1>
            <p className="text-[9px] leading-tight tracking-[0.25em] font-semibold text-[#FF4D00] uppercase mt-1 truncate">
              Suite 04 • Eng
            </p>
          </div>
        </div>

        {/* Primary CTA */}
        <div className="px-1 mb-6">
          <button
            id="btn-new-project-sidebar"
            onClick={onOpenNewProject}
            className="w-full bg-white text-black text-[10px] leading-tight tracking-[0.2em] font-bold py-2.5 px-3 rounded-none hover:bg-[#FF4D00] hover:text-white transition-colors duration-150 flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98] cursor-pointer uppercase"
          >
            <span className="material-symbols-outlined text-[15px]">add</span>
            <span>New Project</span>
          </button>
        </div>

        {/* Navigation Section Title */}
        <div className="px-2 mb-2">
          <span className="text-[9px] uppercase tracking-[0.3em] text-white/30 font-medium">
            Navigation
          </span>
        </div>

        {/* Navigation Tabs */}
        <div className="flex-1 overflow-y-auto space-y-1">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive =
                currentTab === item.id ||
                (item.id === 'backlog' && currentTab === 'task-detail');
              return (
                <li key={item.id}>
                  <button
                    id={`nav-link-${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left flex items-center justify-between px-3 py-2 transition-all duration-150 active:scale-[0.98] cursor-pointer text-[11px] uppercase tracking-[0.18em] ${
                      isActive
                        ? 'bg-white/5 text-white border-l-2 border-[#FF4D00] font-semibold'
                        : 'text-white/50 hover:bg-white/[0.03] hover:text-white border-l-2 border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <span
                        className={`material-symbols-outlined text-[16px] ${
                          isActive ? 'filled text-[#FF4D00]' : 'text-white/40'
                        }`}
                      >
                        {item.icon}
                      </span>
                      <span className="truncate">{item.label}</span>
                    </div>
                    <span
                      className={`text-[9px] font-mono ${
                        isActive ? 'text-[#FF4D00]' : 'opacity-20'
                      }`}
                    >
                      {item.code}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Footer Navigation */}
        <div className="pt-4 mt-auto border-t border-white/10 space-y-1">
          <ul className="flex flex-col gap-1">
            <li>
              <button
                id="nav-link-settings"
                onClick={() => handleNavClick('settings')}
                className={`w-full text-left flex items-center justify-between px-3 py-2 transition-colors duration-150 cursor-pointer text-[11px] uppercase tracking-[0.18em] ${
                  currentTab === 'settings'
                    ? 'bg-white/5 text-white border-l-2 border-[#FF4D00]'
                    : 'text-white/50 hover:bg-white/[0.03] hover:text-white border-l-2 border-transparent'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[16px]">settings</span>
                  <span className="truncate">Settings</span>
                </div>
                <span className="text-[9px] font-mono opacity-20">05</span>
              </button>
            </li>
            <li>
              <button
                id="nav-link-documentation"
                onClick={() => handleNavClick('documentation')}
                className={`w-full text-left flex items-center justify-between px-3 py-2 transition-colors duration-150 cursor-pointer text-[11px] uppercase tracking-[0.18em] ${
                  currentTab === 'documentation'
                    ? 'bg-white/5 text-white border-l-2 border-[#FF4D00]'
                    : 'text-white/50 hover:bg-white/[0.03] hover:text-white border-l-2 border-transparent'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[16px]">menu_book</span>
                  <span className="truncate">Docs</span>
                </div>
                <span className="text-[9px] font-mono opacity-20">06</span>
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
};

