import React from 'react';
import { Task, TaskStatus } from '../types';

interface SprintsViewProps {
  tasks: Task[];
  onSelectTask: (taskId: string) => void;
  onOpenCreateTask: () => void;
}

export const SprintsView: React.FC<SprintsViewProps> = ({
  tasks,
  onSelectTask,
  onOpenCreateTask,
}) => {
  const sprintTasks = tasks.filter((t) => t.sprint === 'Sprint 42');
  const completedTasks = sprintTasks.filter((t) => t.status === 'Done').length;
  const inProgressTasks = sprintTasks.filter((t) => t.status === 'In Progress').length;
  const todoTasks = sprintTasks.filter((t) => t.status === 'Todo').length;

  const totalPoints = 96;
  const completedPoints = 64;
  const remainingPoints = 32;

  return (
    <main
      id="sprints-canvas"
      className="max-w-[1300px] mx-auto px-4 md:px-8 py-6 font-sans min-h-screen"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-4 border-b border-white/10">
        <div>
          <div className="text-[10px] font-mono tracking-[0.25em] font-bold text-[#FF4D00] mb-1 flex items-center gap-1.5 uppercase">
            <span>● ACTIVE ITERATION</span>
          </div>
          <h1 className="text-[28px] md:text-[36px] font-serif italic text-white tracking-tight">
            Sprint 42: Core Architecture & Performance
          </h1>
          <p className="text-[12px] text-white/50 font-mono mt-1 uppercase tracking-wider">
            Oct 16 – Oct 30, 2024 • 6 days remaining • Goal: Complete WebSocket pipeline & Auth v2
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenCreateTask}
            className="h-9 px-4 bg-white text-black text-[10px] font-bold uppercase tracking-[0.15em] hover:bg-[#FF4D00] hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            <span>Add to Sprint</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
        <div className="bg-[#111111] border border-white/10 p-5 relative">
          <div className="text-[9px] font-mono font-bold text-[#FF4D00] uppercase tracking-[0.25em] mb-2">
            BURN-DOWN VELOCITY
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-[32px] font-bold text-white">{completedPoints}</span>
            <span className="text-[13px] font-mono text-white/40">/ {totalPoints} SP</span>
          </div>
          <div className="w-full bg-white/10 h-1 mt-3">
            <div
              className="bg-[#FF4D00] h-1"
              style={{ width: `${(completedPoints / totalPoints) * 100}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-white/50 mt-2 font-mono uppercase">
            <span>67% Complete</span>
            <span>{remainingPoints} SP Remaining</span>
          </div>
        </div>

        <div className="bg-[#111111] border border-white/10 p-5">
          <div className="text-[9px] font-mono font-bold text-[#FF4D00] uppercase tracking-[0.25em] mb-2">
            STATUS BREAKDOWN
          </div>
          <div className="flex items-baseline gap-6">
            <div>
              <span className="text-[28px] font-bold text-[#22C55E] font-sans">{completedTasks}</span>
              <span className="text-[10px] font-mono uppercase text-white/40 block">Done</span>
            </div>
            <div>
              <span className="text-[28px] font-bold text-[#FF4D00] font-sans">{inProgressTasks}</span>
              <span className="text-[10px] font-mono uppercase text-white/40 block">In Flight</span>
            </div>
            <div>
              <span className="text-[28px] font-bold text-white/40 font-sans">{todoTasks}</span>
              <span className="text-[10px] font-mono uppercase text-white/40 block">Pending</span>
            </div>
          </div>
        </div>

        <div className="bg-[#111111] border border-white/10 p-5">
          <div className="text-[9px] font-mono font-bold text-[#FF4D00] uppercase tracking-[0.25em] mb-2">
            TEAM CAPACITY
          </div>
          <div className="text-[32px] font-bold text-white font-sans">92%</div>
          <p className="text-[11px] text-white/40 mt-1 font-mono uppercase">6 of 7 engineers allocated</p>
        </div>
      </div>

      {/* Sprint Tasks Table */}
      <div className="bg-[#111111] border border-white/10">
        <div className="p-4 border-b border-white/10 bg-[#0D0D0D] flex justify-between items-center">
          <h2 className="text-[11px] font-mono font-bold text-white uppercase tracking-[0.2em]">Sprint Backlog</h2>
          <span className="text-[10px] font-mono uppercase text-white/40">{sprintTasks.length} Issues</span>
        </div>

        <div className="divide-y divide-white/5 font-sans">
          {sprintTasks.map((task) => (
            <div
              key={task.id}
              onClick={() => onSelectTask(task.id)}
              className="p-4 hover:bg-white/[0.02] flex items-center justify-between gap-4 cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-[11px] text-[#FF4D00] shrink-0 font-bold">{task.id}</span>
                <span className="text-[13px] text-white/90 hover:text-white truncate font-medium">
                  {task.title}
                </span>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <span
                  className={`px-2 py-0.5 text-[10px] font-mono uppercase ${
                    task.status === 'Done'
                      ? 'bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/30'
                      : task.status === 'In Progress'
                      ? 'bg-[#FF4D00]/10 text-[#FF4D00] border border-[#FF4D00]/30'
                      : 'bg-white/5 text-white/40 border border-white/10'
                  }`}
                >
                  {task.status}
                </span>
                {task.assignee && (
                  <div className="w-5 h-5 overflow-hidden border border-white/20">
                    <img
                      src={task.assignee.avatar}
                      alt={task.assignee.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

