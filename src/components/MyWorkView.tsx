import React from 'react';
import { Task, User } from '../types';
import { USERS } from '../mockData';

interface MyWorkViewProps {
  tasks: Task[];
  onSelectTask: (taskId: string) => void;
}

export const MyWorkView: React.FC<MyWorkViewProps> = ({ tasks, onSelectTask }) => {
  const currentUser = USERS.alex;
  const myTasks = tasks.filter((t) => t.assignee?.id === currentUser.id);

  return (
    <main
      id="my-work-canvas"
      className="max-w-[1100px] mx-auto px-4 md:px-8 py-6 font-sans min-h-screen"
    >
      {/* Profile Header */}
      <div className="bg-[#111111] border border-white/10 p-6 mb-8 flex flex-col sm:flex-row items-start sm:items-center gap-5 relative">
        <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#FF4D00]" />
        <div className="w-14 h-14 overflow-hidden border border-white/20 bg-white/5 shrink-0">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex-1">
          <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#FF4D00] mb-1">
            CONTRIBUTOR PROFILE
          </div>
          <h1 className="text-[26px] font-serif italic text-white">{currentUser.name}</h1>
          <p className="text-[12px] text-white/50 font-mono uppercase tracking-wider">{currentUser.role} • Engineering</p>
          <div className="flex flex-wrap items-center gap-3 mt-3 text-[11px] font-mono uppercase text-white/60">
            <span className="text-white font-bold">{myTasks.length} Assigned Tasks</span>
            <span className="text-white/20">/</span>
            <span>4 Pull Requests Open</span>
            <span className="text-white/20">/</span>
            <span className="text-[#22C55E] font-bold">Active on Sprint 42</span>
          </div>
        </div>
      </div>

      {/* Assigned Tasks */}
      <div className="bg-[#111111] border border-white/10">
        <div className="p-4 border-b border-white/10 bg-[#0D0D0D] flex justify-between items-center">
          <h2 className="text-[11px] font-mono font-bold text-white uppercase tracking-[0.2em]">Assigned to Me</h2>
          <span className="text-[10px] font-mono uppercase text-white/40">{myTasks.length} Tasks</span>
        </div>

        <div className="divide-y divide-white/5">
          {myTasks.map((task) => (
            <div
              key={task.id}
              onClick={() => onSelectTask(task.id)}
              className="p-4 hover:bg-white/[0.02] flex items-center justify-between gap-4 cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-[11px] text-[#FF4D00] font-bold shrink-0">{task.id}</span>
                <span className="text-[13px] text-white/90 hover:text-white truncate font-medium">
                  {task.title}
                </span>
              </div>
              <div className="flex items-center gap-4 shrink-0 font-mono text-[11px]">
                <span className="text-white/40">{task.dueDate}</span>
                <span
                  className={`px-2 py-0.5 text-[10px] uppercase ${
                    task.status === 'In Progress'
                      ? 'bg-[#FF4D00]/10 text-[#FF4D00] border border-[#FF4D00]/30'
                      : 'bg-white/5 text-white/40 border border-white/10'
                  }`}
                >
                  {task.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

