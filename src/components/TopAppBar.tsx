import React from 'react';
import { ViewTab } from '../types';

interface TopAppBarProps {
  currentTab: ViewTab;
  onSelectTab: (tab: ViewTab) => void;
  onOpenCommandPalette: () => void;
  onToggleNotifications: () => void;
  onToggleHelp: () => void;
  onToggleMobileMenu: () => void;
  unreadCount?: number;
}

export const TopAppBar: React.FC<TopAppBarProps> = ({
  currentTab,
  onSelectTab,
  onOpenCommandPalette,
  onToggleNotifications,
  onToggleHelp,
  onToggleMobileMenu,
  unreadCount = 2,
}) => {
  const profileAvatar =
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDDFic4W12USRCdsL51ECZ9JjzXfwreWiGmQf1SxNnw7poRq5hNVKra3OvEIk13HY4fVuYvZhVDEwGGtQ8B4FLHNEcBthpeen8QmnQpI_ISSICz_BpcSjqxacmvtr0zYHXL_PKF7YMWcUNKFqspvOZXSiJIp-tnj805TRoLt9rTZfJsPce3CWsZIIWcv9Qrml-NviTfXambtPgJQHZBxmYR4kBrPQzoSJLfODLVc4lGpM15IKX_TtcEQQ';

  const isDashboardActive = currentTab === 'dashboard';
  const isBacklogActive = currentTab === 'backlog' || currentTab === 'task-detail';
  const isDocsActive = currentTab === 'docs';
  const isSprintsActive = currentTab === 'sprints';

  return (
    <header
      id="top-app-bar"
      className="bg-[#0A0A0A]/90 backdrop-blur-md text-[#F0F0F0] h-14 fixed top-0 right-0 left-0 md:left-[240px] z-20 border-b border-white/10 flex justify-between items-center px-4 md:px-6 w-auto md:w-[calc(100%-240px)] font-sans"
    >
      {/* Left side: Mobile Toggle & Navigation Links */}
      <div className="flex items-center gap-4">
        {/* Mobile menu trigger */}
        <button
          id="btn-mobile-menu"
          onClick={onToggleMobileMenu}
          className="md:hidden text-white/60 hover:text-white p-1.5 hover:bg-white/5 transition-colors"
          aria-label="Open menu"
        >
          <span className="material-symbols-outlined text-[20px]">menu</span>
        </button>

        {/* Mobile title */}
        <span className="md:hidden font-light uppercase tracking-[0.2em] text-[13px] text-white">
          TaskFlow
        </span>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex gap-6 h-14 items-center">
          <button
            id="nav-tab-dashboard"
            onClick={() => onSelectTab('dashboard')}
            className={`h-full flex items-center px-1 text-[11px] uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer active:opacity-80 relative ${
              isDashboardActive
                ? 'text-white font-bold border-b-2 border-[#FF4D00]'
                : 'text-white/40 hover:text-white'
            }`}
          >
            Dashboard
          </button>
          <button
            id="nav-tab-backlog"
            onClick={() => onSelectTab('backlog')}
            className={`h-full flex items-center px-1 text-[11px] uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer active:opacity-80 relative ${
              isBacklogActive
                ? 'text-white font-bold border-b-2 border-[#FF4D00]'
                : 'text-white/40 hover:text-white'
            }`}
          >
            Backlog
          </button>
          <button
            id="nav-tab-docs"
            onClick={() => onSelectTab('docs')}
            className={`h-full flex items-center px-1 text-[11px] uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer active:opacity-80 relative ${
              isDocsActive
                ? 'text-white font-bold border-b-2 border-[#FF4D00]'
                : 'text-white/40 hover:text-white'
            }`}
          >
            Google Docs
          </button>
          <button
            id="nav-tab-sprints"
            onClick={() => onSelectTab('sprints')}
            className={`h-full flex items-center px-1 text-[11px] uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer active:opacity-80 relative ${
              isSprintsActive
                ? 'text-white font-bold border-b-2 border-[#FF4D00]'
                : 'text-white/40 hover:text-white'
            }`}
          >
            Sprints
          </button>
        </nav>
      </div>

      {/* Right side: Search & Actions */}
      <div className="flex items-center gap-3">
        {/* Search Bar - triggers Command Palette */}
        <div
          id="search-bar-trigger"
          onClick={onOpenCommandPalette}
          className="relative hidden sm:flex items-center w-48 md:w-60 bg-white/[0.03] border border-white/10 hover:border-white/20 px-3 py-1.5 text-[11px] text-white/50 hover:text-white cursor-pointer transition-colors"
        >
          <span className="material-symbols-outlined text-[15px] text-[#FF4D00] mr-2">
            search
          </span>
          <span className="text-white/40 select-none text-[10px] uppercase tracking-[0.15em] truncate">
            Search tasks, IDs...
          </span>
          <div className="ml-auto flex items-center gap-1">
            <kbd className="font-mono text-[9px] text-white/40 bg-white/5 px-1 py-0.5 border border-white/10">
              ⌘K
            </kbd>
          </div>
        </div>

        {/* Mobile Search Icon */}
        <button
          id="btn-mobile-search"
          onClick={onOpenCommandPalette}
          className="sm:hidden text-white/60 hover:text-white p-1.5 hover:bg-white/5 transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]">search</span>
        </button>

        {/* Notifications Button */}
        <button
          id="btn-notifications"
          onClick={onToggleNotifications}
          className="text-white/60 hover:text-white p-1.5 hover:bg-white/5 transition-colors relative cursor-pointer"
          title="Notifications"
        >
          <span className="material-symbols-outlined text-[18px]">notifications</span>
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#FF4D00] rounded-full shadow-[0_0_6px_#FF4D00]"></span>
          )}
        </button>

        {/* Help Button */}
        <button
          id="btn-help-outline"
          onClick={onToggleHelp}
          className="text-white/60 hover:text-white p-1.5 hover:bg-white/5 transition-colors cursor-pointer hidden sm:block"
          title="Help & Shortcuts"
        >
          <span className="material-symbols-outlined text-[18px]">help_outline</span>
        </button>

        {/* Profile Avatar */}
        <div
          id="user-profile-header-avatar"
          onClick={() => onSelectTab('my-work')}
          className="w-7 h-7 border border-white/20 hover:border-[#FF4D00] overflow-hidden ml-1 cursor-pointer transition-colors bg-[#111111]"
          title="Alex Chen (Engineering)"
        >
          <img
            src={profileAvatar}
            alt="User Profile"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </header>
  );
};

