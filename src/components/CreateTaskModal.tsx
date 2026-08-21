import React, { useState } from 'react';
import { Task, TaskPriority, TaskStatus, User } from '../types';
import { USERS } from '../mockData';

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateTask: (task: Task) => void;
}

export const CreateTaskModal: React.FC<CreateTaskModalProps> = ({
  isOpen,
  onClose,
  onCreateTask,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('Medium');
  const [status, setStatus] = useState<TaskStatus>('Todo');
  const [assigneeKey, setAssigneeKey] = useState<string>('alex');
  const [project, setProject] = useState('PROJECT ALPHA');
  const [epic, setEpic] = useState('Core Architecture');
  const [dueDate, setDueDate] = useState('Nov 15, 2024');
  const [labels, setLabels] = useState('backend, core');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const assignedUser = USERS[assigneeKey] || USERS.alex;
    const labelList = labels
      .split(',')
      .map((l) => l.trim().toLowerCase())
      .filter(Boolean);

    const newTask: Task = {
      id: `TSK-${Math.floor(100 + Math.random() * 900)}`,
      title: title.trim(),
      description: description.trim() || 'No description provided.',
      acceptanceCriteria: ['Pass automated unit and integration tests.'],
      status,
      priority,
      assignee: assignedUser,
      reporter: USERS.sarahC,
      dueDate,
      project,
      sprint: 'Sprint 42',
      epic,
      labels: labelList.length > 0 ? labelList : ['engineering'],
      subtasks: [
        { id: `sub-${Date.now()}-1`, title: 'Design and specification', completed: false },
        { id: `sub-${Date.now()}-2`, title: 'Implementation & tests', completed: false },
      ],
      comments: [],
      history: [
        {
          id: `hist-${Date.now()}`,
          author: USERS.alex,
          action: 'created task',
          timestamp: 'Just now',
          type: 'create',
        },
      ],
      timeLoggedHours: 0,
      timeLoggedMinutes: 0,
      estimatedHours: 8,
    };

    onCreateTask(newTask);
    onClose();
    setTitle('');
    setDescription('');
  };

  return (
    <div
      id="modal-create-task-backdrop"
      className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4 backdrop-blur-sm font-sans"
      onClick={onClose}
    >
      <div
        id="modal-create-task"
        onClick={(e) => e.stopPropagation()}
        className="bg-[#0E0E0E] border border-white/15 w-full max-w-xl shadow-2xl overflow-hidden animate-fade-in relative"
      >
        <div className="p-4 border-b border-white/10 flex justify-between items-center bg-[#090909]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#FF4D00]" />
            <h3 className="text-[12px] font-mono font-bold text-white uppercase tracking-[0.2em]">Create New Task</h3>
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
              Task Title *
            </label>
            <input
              id="input-new-task-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Implement WebSocket Reconnect Logic"
              className="w-full bg-[#141414] border border-white/10 px-3.5 py-2.5 text-[13px] text-white focus:border-[#FF4D00] focus:outline-none transition-colors"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono font-bold text-white/50 uppercase tracking-[0.2em] mb-1.5">
              Description
            </label>
            <textarea
              id="input-new-task-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide context, acceptance criteria, or technical references..."
              className="w-full bg-[#141414] border border-white/10 px-3.5 py-2.5 text-[13px] text-white focus:border-[#FF4D00] focus:outline-none resize-none transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-mono font-bold text-white/50 uppercase tracking-[0.2em] mb-1.5">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskPriority)}
                className="w-full bg-[#141414] border border-white/10 px-3 py-2 text-[12px] text-white focus:border-[#FF4D00] focus:outline-none"
              >
                <option value="High">High Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="Low">Low Priority</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-mono font-bold text-white/50 uppercase tracking-[0.2em] mb-1.5">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as TaskStatus)}
                className="w-full bg-[#141414] border border-white/10 px-3 py-2 text-[12px] text-white focus:border-[#FF4D00] focus:outline-none"
              >
                <option value="Todo">Todo</option>
                <option value="In Progress">In Progress</option>
                <option value="Done">Done</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-mono font-bold text-white/50 uppercase tracking-[0.2em] mb-1.5">
                Assignee
              </label>
              <select
                value={assigneeKey}
                onChange={(e) => setAssigneeKey(e.target.value)}
                className="w-full bg-[#141414] border border-white/10 px-3 py-2 text-[12px] text-white focus:border-[#FF4D00] focus:outline-none"
              >
                <option value="alex">Alex Chen (Senior Backend)</option>
                <option value="sarahChen">Sarah Chen (Core Systems)</option>
                <option value="sarahC">Sarah Connor (Tech Lead)</option>
                <option value="marcus">Marcus Vance (Infrastructure)</option>
                <option value="sarahJ">Sarah Jenkins (Data)</option>
                <option value="michaelO">Michael O. (DevOps)</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-mono font-bold text-white/50 uppercase tracking-[0.2em] mb-1.5">
                Due Date
              </label>
              <input
                type="text"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full bg-[#141414] border border-white/10 px-3 py-2 text-[12px] text-white focus:border-[#FF4D00] focus:outline-none font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-mono font-bold text-white/50 uppercase tracking-[0.2em] mb-1.5">
                Project / Epic
              </label>
              <input
                type="text"
                value={epic}
                onChange={(e) => setEpic(e.target.value)}
                placeholder="e.g. Real-time Architecture"
                className="w-full bg-[#141414] border border-white/10 px-3 py-2 text-[12px] text-white focus:border-[#FF4D00] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono font-bold text-white/50 uppercase tracking-[0.2em] mb-1.5">
                Labels (comma separated)
              </label>
              <input
                type="text"
                value={labels}
                onChange={(e) => setLabels(e.target.value)}
                placeholder="backend, websockets"
                className="w-full bg-[#141414] border border-white/10 px-3 py-2 text-[12px] text-white focus:border-[#FF4D00] focus:outline-none font-mono"
              />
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
              id="btn-submit-create-task"
              type="submit"
              className="px-5 py-2 text-[10px] font-mono uppercase font-bold tracking-[0.15em] bg-white text-black hover:bg-[#FF4D00] hover:text-white transition-colors cursor-pointer"
            >
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

