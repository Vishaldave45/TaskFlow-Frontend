import React, { useState, useEffect } from 'react';
import { Task, Project, ViewTab } from '../types';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  tasks: Task[];
  projects: Project[];
  onSelectTask: (taskId: string) => void;
  onSelectProject: (projectId: string) => void;
  onNavigateTab: (tab: ViewTab) => void;
  onOpenCreateTask: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  tasks,
  projects,
  onSelectTask,
  onSelectProject,
  onNavigateTab,
  onOpenCreateTask,
}) => {
  const [query, setQuery] = useState('');

  // Keyboard shortcut listener (ESC to close)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.toLowerCase().trim();

  const matchedTasks = tasks.filter(
    (t) => t.id.toLowerCase().includes(q) || t.title.toLowerCase().includes(q)
  );

  const matchedProjects = projects.filter((p) => p.name.toLowerCase().includes(q));

  const quickActions: { id: string; label: string; icon: string; action: () => void }[] = [
    {
      id: 'act-new-task',
      label: 'Create New Task',
      icon: 'add_task',
      action: () => {
        onOpenCreateTask();
        onClose();
      },
    },
    {
      id: 'act-nav-overview',
      label: 'Go to Overview Dashboard',
      icon: 'dashboard',
      action: () => {
        onNavigateTab('dashboard');
        onClose();
      },
    },
    {
      id: 'act-nav-backlog',
      label: 'Go to Backlog & Tasks',
      icon: 'list_alt',
      action: () => {
        onNavigateTab('backlog');
        onClose();
      },
    },
    {
      id: 'act-nav-sprints',
      label: 'Go to Sprints Board',
      icon: 'timer',
      action: () => {
        onNavigateTab('sprints');
        onClose();
      },
    },
    {
      id: 'act-nav-activity',
      label: 'Go to Activity Feed',
      icon: 'history',
      action: () => {
        onNavigateTab('activity');
        onClose();
      },
    },
    {
      id: 'act-nav-my-work',
      label: 'Go to My Work',
      icon: 'person',
      action: () => {
        onNavigateTab('my-work');
        onClose();
      },
    },
    {
      id: 'act-nav-docs',
      label: 'Go to Documentation & README',
      icon: 'menu_book',
      action: () => {
        onNavigateTab('documentation');
        onClose();
      },
    },
  ].filter((a) => a.label.toLowerCase().includes(q));

  return (
    <div
      id="command-palette-backdrop"
      className="fixed inset-0 bg-black/85 z-50 flex items-start justify-center pt-20 px-4 backdrop-blur-sm font-sans"
      onClick={onClose}
    >
      <div
        id="command-palette-modal"
        onClick={(e) => e.stopPropagation()}
        className="bg-[#0E0E0E] border border-white/15 w-full max-w-xl shadow-2xl overflow-hidden animate-fade-in"
      >
        {/* Search Bar Input */}
        <div className="flex items-center px-4 py-3.5 border-b border-white/10 bg-[#090909]">
          <span className="material-symbols-outlined text-[18px] text-[#FF4D00] mr-3">search</span>
          <input
            id="command-palette-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, task ID (e.g. TSK-842), or project..."
            className="w-full bg-transparent text-[13px] text-white focus:outline-none placeholder:text-white/30"
            autoFocus
          />
          <kbd className="font-mono text-[9px] text-white/50 bg-white/5 px-2 py-0.5 border border-white/10 ml-2 uppercase font-bold">
            ESC
          </kbd>
        </div>

        {/* Results Body */}
        <div className="max-h-96 overflow-y-auto p-2 space-y-4">
          {/* Quick Actions */}
          {quickActions.length > 0 && (
            <div>
              <div className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#FF4D00] px-3 py-1 font-bold">
                Quick Actions
              </div>
              <div className="space-y-0.5">
                {quickActions.map((act) => (
                  <div
                    key={act.id}
                    onClick={act.action}
                    className="flex items-center gap-3 px-3 py-2 hover:bg-white/5 cursor-pointer text-white/80 hover:text-white transition-colors text-[13px]"
                  >
                    <span className="material-symbols-outlined text-[16px] text-white/40">
                      {act.icon}
                    </span>
                    <span>{act.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Matched Tasks */}
          {matchedTasks.length > 0 && (
            <div>
              <div className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#FF4D00] px-3 py-1 font-bold">
                Tasks ({matchedTasks.length})
              </div>
              <div className="space-y-0.5">
                {matchedTasks.slice(0, 5).map((t) => (
                  <div
                    key={t.id}
                    onClick={() => {
                      onSelectTask(t.id);
                      onClose();
                    }}
                    className="flex items-center justify-between px-3 py-2 hover:bg-white/5 cursor-pointer text-white/80 hover:text-white transition-colors text-[13px]"
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <span className="font-mono text-[11px] text-[#FF4D00] font-bold">{t.id}</span>
                      <span className="truncate">{t.title}</span>
                    </div>
                    <span className="font-mono text-[10px] uppercase text-white/40 shrink-0 ml-2">
                      {t.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Matched Projects */}
          {matchedProjects.length > 0 && (
            <div>
              <div className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#FF4D00] px-3 py-1 font-bold">
                Projects ({matchedProjects.length})
              </div>
              <div className="space-y-0.5">
                {matchedProjects.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => {
                      onSelectProject(p.id);
                      onClose();
                    }}
                    className="flex items-center justify-between px-3 py-2 hover:bg-white/5 cursor-pointer text-white/80 hover:text-white transition-colors text-[13px]"
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <span className="material-symbols-outlined text-[16px] text-white/40">
                        {p.icon}
                      </span>
                      <span className="truncate">{p.name}</span>
                    </div>
                    <span className="font-mono text-[10px] uppercase text-white/40 shrink-0 ml-2">
                      {p.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {quickActions.length === 0 &&
            matchedTasks.length === 0 &&
            matchedProjects.length === 0 && (
              <div className="text-center py-8 text-white/40 text-[12px] font-mono uppercase">
                No matching results for &ldquo;{query}&rdquo;
              </div>
            )}
        </div>
      </div>
    </div>
  );
};

