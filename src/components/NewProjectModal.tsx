import React, { useState } from 'react';
import { Project } from '../types';

interface NewProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateProject: (project: Project) => void;
}

export const NewProjectModal: React.FC<NewProjectModalProps> = ({
  isOpen,
  onClose,
  onCreateProject,
}) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Core Engineering');
  const [status, setStatus] = useState<'On Track' | 'At Risk' | 'Planning'>('On Track');
  const [dueDate, setDueDate] = useState('Dec 15, 2024');
  const [icon, setIcon] = useState('rocket_launch');
  const [totalTasks, setTotalTasks] = useState(20);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newProj: Project = {
      id: `prj-${Date.now()}`,
      name: name.trim(),
      category,
      status,
      statusColor:
        status === 'On Track'
          ? 'bg-status-in-progress'
          : status === 'At Risk'
          ? 'bg-priority-medium'
          : 'bg-status-todo',
      dueDate,
      completedTasks: 0,
      totalTasks: Number(totalTasks) || 10,
      icon,
    };

    onCreateProject(newProj);
    onClose();
    setName('');
  };

  return (
    <div
      id="modal-new-project-backdrop"
      className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4 backdrop-blur-sm font-sans"
      onClick={onClose}
    >
      <div
        id="modal-new-project"
        onClick={(e) => e.stopPropagation()}
        className="bg-[#0E0E0E] border border-white/15 w-full max-w-lg shadow-2xl overflow-hidden animate-fade-in relative"
      >
        <div className="p-4 border-b border-white/10 flex justify-between items-center bg-[#090909]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#FF4D00]" />
            <h3 className="text-[12px] font-mono font-bold text-white uppercase tracking-[0.2em]">New Engineering Project</h3>
          </div>
          <button
            onClick={onClose}
            className="text-white/40 hover:text-white p-1 hover:bg-white/5 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 md:p-6 space-y-4">
          <div>
            <label className="block text-[10px] font-mono font-bold text-[#FF4D00] uppercase tracking-[0.2em] mb-1.5">
              Project Name *
            </label>
            <input
              id="input-new-project-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Distributed In-Memory Cache Cluster"
              className="w-full bg-[#141414] border border-white/10 px-3.5 py-2.5 text-[13px] text-white focus:border-[#FF4D00] focus:outline-none transition-colors"
              autoFocus
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-mono font-bold text-white/50 uppercase tracking-[0.2em] mb-1.5">
                Category
              </label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g. Platform Infrastructure"
                className="w-full bg-[#141414] border border-white/10 px-3 py-2 text-[12px] text-white focus:border-[#FF4D00] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono font-bold text-white/50 uppercase tracking-[0.2em] mb-1.5">
                Initial Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full bg-[#141414] border border-white/10 px-3 py-2 text-[12px] text-white focus:border-[#FF4D00] focus:outline-none"
              >
                <option value="On Track">On Track</option>
                <option value="At Risk">At Risk</option>
                <option value="Planning">Planning</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-mono font-bold text-white/50 uppercase tracking-[0.2em] mb-1.5">
                Target Release Date
              </label>
              <input
                type="text"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full bg-[#141414] border border-white/10 px-3 py-2 text-[12px] text-white font-mono focus:border-[#FF4D00] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono font-bold text-white/50 uppercase tracking-[0.2em] mb-1.5">
                Icon Identifier
              </label>
              <select
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                className="w-full bg-[#141414] border border-white/10 px-3 py-2 text-[12px] text-white focus:border-[#FF4D00] focus:outline-none font-mono"
              >
                <option value="rocket_launch">rocket_launch</option>
                <option value="payments">payments</option>
                <option value="security">security</option>
                <option value="public">public</option>
                <option value="data_object">data_object</option>
                <option value="lan">lan</option>
                <option value="memory">memory</option>
              </select>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-[10px] font-mono uppercase text-white/50 hover:text-white transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              id="btn-submit-create-project"
              type="submit"
              className="px-5 py-2 text-[10px] font-mono uppercase font-bold tracking-[0.15em] bg-white text-black hover:bg-[#FF4D00] hover:text-white transition-colors cursor-pointer"
            >
              Create Project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

