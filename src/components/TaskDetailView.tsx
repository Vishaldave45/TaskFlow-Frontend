import React, { useState } from 'react';
import { Task, TaskStatus, TaskPriority, User } from '../types';
import { USERS } from '../mockData';

interface TaskDetailViewProps {
  task: Task;
  onBackToBacklog: () => void;
  onUpdateTask: (updatedTask: Task) => void;
}

export const TaskDetailView: React.FC<TaskDetailViewProps> = ({
  task,
  onBackToBacklog,
  onUpdateTask,
}) => {
  const [activeTab, setActiveTab] = useState<'comments' | 'history'>('comments');
  const [newCommentText, setNewCommentText] = useState('');
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');
  const [isAddingSubtask, setIsAddingSubtask] = useState(false);
  const [isAddingLabel, setIsAddingLabel] = useState(false);
  const [newLabelText, setNewLabelText] = useState('');
  const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);
  const [priorityDropdownOpen, setPriorityDropdownOpen] = useState(false);
  const [shareToast, setShareToast] = useState(false);

  // Subtasks completion count
  const completedSubtasks = task.subtasks.filter((s) => s.completed).length;
  const totalSubtasks = task.subtasks.length;

  const handleToggleSubtask = (subtaskId: string) => {
    const updatedSubtasks = task.subtasks.map((s) =>
      s.id === subtaskId ? { ...s, completed: !s.completed } : s
    );
    onUpdateTask({ ...task, subtasks: updatedSubtasks });
  };

  const handleAddSubtask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubtaskTitle.trim()) return;
    const newSub = {
      id: `sub-${Date.now()}`,
      title: newSubtaskTitle.trim(),
      completed: false,
    };
    onUpdateTask({ ...task, subtasks: [...task.subtasks, newSub] });
    setNewSubtaskTitle('');
    setIsAddingSubtask(false);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    const newComment = {
      id: `c-${Date.now()}`,
      author: USERS.alex,
      content: newCommentText.trim(),
      createdAt: 'Just now',
    };

    const newHistoryItem = {
      id: `h-${Date.now()}`,
      author: USERS.alex,
      action: 'commented',
      timestamp: 'Just now',
      detail: newCommentText.trim(),
      type: 'comment' as const,
    };

    onUpdateTask({
      ...task,
      comments: [newComment, ...task.comments],
      history: [newHistoryItem, ...task.history],
    });
    setNewCommentText('');
  };

  const handleAddLabel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLabelText.trim()) return;
    const cleaned = newLabelText.trim().toLowerCase().replace(/\s+/g, '-');
    if (!task.labels.includes(cleaned)) {
      onUpdateTask({ ...task, labels: [...task.labels, cleaned] });
    }
    setNewLabelText('');
    setIsAddingLabel(false);
  };

  const handleRemoveLabel = (labelToRemove: string) => {
    onUpdateTask({ ...task, labels: task.labels.filter((l) => l !== labelToRemove) });
  };

  const handleStatusChange = (newStatus: TaskStatus) => {
    const newHistory = {
      id: `h-${Date.now()}`,
      author: USERS.alex,
      action: `changed status to ${newStatus}`,
      timestamp: 'Just now',
      type: 'status' as const,
    };
    onUpdateTask({
      ...task,
      status: newStatus,
      history: [newHistory, ...task.history],
    });
    setStatusDropdownOpen(false);
  };

  const handlePriorityChange = (newPriority: TaskPriority) => {
    onUpdateTask({ ...task, priority: newPriority });
    setPriorityDropdownOpen(false);
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setShareToast(true);
    setTimeout(() => setShareToast(false), 2500);
  };

  return (
    <main
      id="task-detail-canvas"
      className="max-w-[1300px] mx-auto px-4 md:px-8 py-6 font-sans min-h-screen relative"
    >
      {/* Toast */}
      {shareToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#141414] border border-[#22C55E] text-white px-4 py-2 shadow-2xl flex items-center gap-2 text-[12px] font-mono animate-fade-in">
          <span className="material-symbols-outlined text-[16px] text-[#22C55E]">check_circle</span>
          <span>Task link copied to clipboard</span>
        </div>
      )}

      {/* Breadcrumb & Header Area */}
      <div className="mb-6 pb-4 border-b border-white/10">
        <div className="flex items-center gap-2 text-[10px] uppercase font-mono tracking-[0.2em] text-white/40 mb-2">
          <button
            onClick={onBackToBacklog}
            className="hover:text-[#FF4D00] transition-colors cursor-pointer"
          >
            {task.project || 'ENG-CORE'}
          </button>
          <span>/</span>
          <span>{task.sprint || 'Sprint 42'}</span>
          <span>/</span>
          <span className="text-[#FF4D00] font-bold">{task.id}</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <h1
            id="task-detail-title"
            className="text-[28px] md:text-[36px] leading-tight font-serif italic text-white font-normal tracking-tight"
          >
            {task.title}
          </h1>

          <div className="flex items-center gap-2 shrink-0">
            <button
              id="btn-edit-task"
              onClick={() => {
                const newTitle = prompt('Edit Task Title:', task.title);
                if (newTitle && newTitle.trim()) {
                  onUpdateTask({ ...task, title: newTitle.trim() });
                }
              }}
              className="px-3 py-1.5 border border-white/20 text-white text-[10px] uppercase tracking-[0.15em] font-medium hover:bg-white hover:text-black transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[14px]">edit</span>
              <span>Edit</span>
            </button>

            <button
              id="btn-share-task"
              onClick={handleShare}
              className="px-3 py-1.5 border border-white/20 text-white text-[10px] uppercase tracking-[0.15em] font-medium hover:bg-white hover:text-black transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[14px]">share</span>
              <span>Share</span>
            </button>

            <button
              id="btn-task-more-options"
              onClick={onBackToBacklog}
              className="p-1.5 border border-white/20 text-white hover:bg-[#FF4D00] hover:border-[#FF4D00] transition-colors flex items-center cursor-pointer"
              title="Back to backlog"
            >
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          </div>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: Main Details, Subtasks, Activity (Span 8) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Description Block */}
          <section
            id="section-description"
            className="bg-[#111111] border border-white/10 p-5 relative"
          >
            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#FF4D00]" />
            <h2 className="text-[11px] font-bold text-white uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#FF4D00]" />
              <span>Specification & Scope</span>
            </h2>
            <div className="text-[13px] leading-relaxed text-white/70 space-y-3 font-sans">
              <p>{task.description}</p>

              {task.acceptanceCriteria && task.acceptanceCriteria.length > 0 && (
                <div className="mt-4 pt-4 border-t border-white/5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF4D00] mb-2">
                    Acceptance Criteria:
                  </p>
                  <ul className="space-y-1.5 font-mono text-[12px] text-white/80">
                    {task.acceptanceCriteria.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#FF4D00] mt-0.5">▪</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {task.codeSnippet && (
                <div className="bg-[#0A0A0A] border border-white/10 p-4 mt-3 font-mono text-[11px] text-white/90 overflow-x-auto">
                  <pre>
                    <code>{task.codeSnippet}</code>
                  </pre>
                </div>
              )}
            </div>
          </section>

          {/* Subtasks Section */}
          <section id="section-subtasks" className="bg-[#111111] border border-white/10 p-5">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/10">
              <h2 className="text-[11px] font-bold text-white uppercase tracking-[0.2em] flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#FF4D00]" />
                <span>Sub-Task Pipeline</span>
              </h2>
              <span className="text-[9px] font-mono uppercase tracking-wider text-white/50 bg-white/5 border border-white/10 px-2 py-0.5">
                {completedSubtasks} of {totalSubtasks} completed
              </span>
            </div>

            <div className="space-y-1">
              {task.subtasks.map((subtask) => (
                <div
                  key={subtask.id}
                  id={`subtask-item-${subtask.id}`}
                  onClick={() => handleToggleSubtask(subtask.id)}
                  className="flex items-center gap-3 p-2.5 hover:bg-white/[0.02] transition-colors border-b border-white/5 last:border-0 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={subtask.completed}
                    onChange={() => handleToggleSubtask(subtask.id)}
                    className="h-3.5 w-3.5 accent-[#FF4D00] bg-black border-white/30 cursor-pointer"
                  />
                  <span
                    className={`flex-1 text-[13px] tracking-wide ${
                      subtask.completed
                        ? 'line-through text-white/30'
                        : 'text-white/90'
                    }`}
                  >
                    {subtask.title}
                  </span>
                  {subtask.assignee ? (
                    <div className="w-5 h-5 overflow-hidden border border-white/20 shrink-0">
                      <img
                        src={subtask.assignee.avatar}
                        alt={subtask.assignee.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ) : (
                    <span className="text-white/20 text-[10px] font-mono">-</span>
                  )}
                </div>
              ))}
            </div>

            {/* Add Subtask input */}
            {isAddingSubtask ? (
              <form onSubmit={handleAddSubtask} className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={newSubtaskTitle}
                  onChange={(e) => setNewSubtaskTitle(e.target.value)}
                  placeholder="Enter subtask title..."
                  className="flex-1 bg-[#0A0A0A] border border-white/20 px-3 py-1.5 text-[12px] text-white focus:border-[#FF4D00] focus:outline-none"
                  autoFocus
                />
                <button
                  type="submit"
                  className="bg-white text-black px-3 py-1.5 text-[10px] uppercase font-bold tracking-wider hover:bg-[#FF4D00] hover:text-white transition-colors"
                >
                  Add
                </button>
                <button
                  type="button"
                  onClick={() => setIsAddingSubtask(false)}
                  className="px-2 py-1.5 text-white/50 hover:text-white text-[11px]"
                >
                  Cancel
                </button>
              </form>
            ) : (
              <button
                id="btn-add-subtask"
                onClick={() => setIsAddingSubtask(true)}
                className="mt-3 text-[10px] font-mono uppercase tracking-[0.15em] text-white/40 hover:text-[#FF4D00] transition-colors flex items-center gap-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[14px]">add</span>
                <span>Add Subtask</span>
              </button>
            )}
          </section>

          {/* Activity & Comments Hub */}
          <section id="section-activity-comments">
            <div className="border-b border-white/10 flex gap-6 mb-4">
              <button
                id="tab-comments"
                onClick={() => setActiveTab('comments')}
                className={`text-[11px] uppercase tracking-[0.2em] font-bold pb-2 cursor-pointer transition-colors ${
                  activeTab === 'comments'
                    ? 'text-[#FF4D00] border-b-2 border-[#FF4D00]'
                    : 'text-white/40 hover:text-white'
                }`}
              >
                Comments ({task.comments.length + 1})
              </button>
              <button
                id="tab-history"
                onClick={() => setActiveTab('history')}
                className={`text-[11px] uppercase tracking-[0.2em] font-bold pb-2 cursor-pointer transition-colors ${
                  activeTab === 'history'
                    ? 'text-[#FF4D00] border-b-2 border-[#FF4D00]'
                    : 'text-white/40 hover:text-white'
                }`}
              >
                Audit Log
              </button>
            </div>

            {/* Comments Tab View */}
            {activeTab === 'comments' && (
              <>
                {/* Rich Comment Composer */}
                <form
                  onSubmit={handleAddComment}
                  className="bg-[#111111] border border-white/10 flex flex-col focus-within:border-white/30 transition-colors mb-6"
                >
                  <div className="flex items-center gap-1 border-b border-white/5 p-1.5 bg-[#0D0D0D]">
                    <button
                      type="button"
                      onClick={() => setNewCommentText((prev) => prev + '**bold text**')}
                      className="p-1 text-white/40 hover:text-white"
                      title="Bold"
                    >
                      <span className="material-symbols-outlined text-[15px]">format_bold</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setNewCommentText((prev) => prev + '_italic text_')}
                      className="p-1 text-white/40 hover:text-white"
                      title="Italic"
                    >
                      <span className="material-symbols-outlined text-[15px]">format_italic</span>
                    </button>
                    <div className="w-[1px] h-3 bg-white/10 mx-1" />
                    <button
                      type="button"
                      onClick={() => setNewCommentText((prev) => prev + '`inline code`')}
                      className="p-1 text-white/40 hover:text-white"
                      title="Code"
                    >
                      <span className="material-symbols-outlined text-[15px]">code</span>
                    </button>
                  </div>
                  <textarea
                    id="input-comment-body"
                    value={newCommentText}
                    onChange={(e) => setNewCommentText(e.target.value)}
                    placeholder="Write a technical comment..."
                    rows={3}
                    className="bg-transparent border-none text-white text-[13px] leading-relaxed p-4 resize-y min-h-[80px] placeholder:text-white/30 outline-none"
                  />
                  <div className="p-2.5 flex justify-end border-t border-white/5 bg-[#0D0D0D]">
                    <button
                      id="btn-submit-comment"
                      type="submit"
                      disabled={!newCommentText.trim()}
                      className="bg-white text-black px-4 py-1.5 text-[10px] uppercase font-bold tracking-wider hover:bg-[#FF4D00] hover:text-white disabled:opacity-30 transition-colors cursor-pointer"
                    >
                      Post Comment
                    </button>
                  </div>
                </form>

                {/* Chronological Activity Log */}
                <div className="space-y-4">
                  {/* Sarah Connor Comment */}
                  <div className="bg-[#111111] border border-white/10 p-4 relative">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 border border-white/20 overflow-hidden">
                          <img
                            src={USERS.sarahC.avatar}
                            alt="Sarah Connor"
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <span className="text-[12px] font-bold text-white">Sarah Connor</span>
                      </div>
                      <span className="font-mono text-[9px] text-white/40 uppercase tracking-wider">
                        2 hours ago
                      </span>
                    </div>
                    <p className="text-[13px] text-white/70 leading-relaxed">
                      I&apos;ve finished testing the connection pooling on staging. The load average
                      dropped by ~40%. Safe to proceed with the frontend integration.
                    </p>
                  </div>

                  {/* User-added comments */}
                  {task.comments.map((comm) => (
                    <div key={comm.id} className="bg-[#111111] border border-white/10 p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-5 h-5 border border-white/20 overflow-hidden">
                            <img
                              src={comm.author.avatar}
                              alt={comm.author.name}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <span className="text-[12px] font-bold text-white">{comm.author.name}</span>
                        </div>
                        <span className="font-mono text-[9px] text-white/40 uppercase tracking-wider">
                          {comm.createdAt}
                        </span>
                      </div>
                      <p className="text-[13px] text-white/70 leading-relaxed whitespace-pre-wrap">
                        {comm.content}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* History Tab View */}
            {activeTab === 'history' && (
              <div className="bg-[#111111] border border-white/10 p-4 divide-y divide-white/5 font-mono text-[11px]">
                {task.history && task.history.length > 0 ? (
                  task.history.map((hist) => (
                    <div key={hist.id} className="py-2.5 flex items-center justify-between">
                      <div>
                        <span className="text-white font-bold">
                          {typeof hist.author === 'string'
                            ? hist.author
                            : hist.author.name}
                        </span>{' '}
                        <span className="text-white/50">{hist.action}</span>
                        {hist.detail && (
                          <span className="text-[#FF4D00] ml-1">
                            &ldquo;{hist.detail}&rdquo;
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-white/40 shrink-0">
                        {hist.timestamp}
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-6 text-white/40 text-[12px]">
                    No historical modifications recorded.
                  </div>
                )}
              </div>
            )}
          </section>
        </div>

        {/* RIGHT COLUMN: Metadata (Span 4) */}
        <aside className="lg:col-span-4 space-y-5">
          {/* Meta Bento Box */}
          <div
            id="panel-meta-box"
            className="bg-[#111111] border border-white/10 p-4 space-y-3"
          >
            <div className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#FF4D00] pb-2 border-b border-white/10">
              SYSTEM ATTRIBUTES
            </div>

            {/* Status */}
            <div className="relative">
              <div
                id="meta-field-status"
                onClick={() => setStatusDropdownOpen(!statusDropdownOpen)}
                className="flex items-center justify-between py-1.5 hover:bg-white/[0.02] cursor-pointer"
              >
                <span className="text-[11px] font-mono uppercase tracking-wider text-white/40">Status</span>
                <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-2 py-0.5">
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      task.status === 'In Progress'
                        ? 'bg-[#FF4D00]'
                        : task.status === 'Done'
                        ? 'bg-[#22C55E]'
                        : 'bg-white/40'
                    }`}
                  />
                  <span className="text-[11px] font-mono uppercase text-white font-medium">
                    {task.status}
                  </span>
                </div>
              </div>

              {statusDropdownOpen && (
                <div className="absolute right-0 top-8 z-30 w-36 bg-[#141414] border border-white/10 shadow-2xl py-1">
                  {(['Todo', 'In Progress', 'Done'] as TaskStatus[]).map((st) => (
                    <button
                      key={st}
                      onClick={() => handleStatusChange(st)}
                      className="w-full text-left px-3 py-1.5 text-[11px] font-mono uppercase hover:bg-white/5 flex items-center justify-between cursor-pointer"
                    >
                      <span className={task.status === st ? 'text-[#FF4D00]' : 'text-white/70'}>
                        {st}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Assignee */}
            <div
              id="meta-field-assignee"
              className="flex items-center justify-between py-1.5 hover:bg-white/[0.02]"
            >
              <span className="text-[11px] font-mono uppercase tracking-wider text-white/40">Assignee</span>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 overflow-hidden border border-white/20">
                  <img
                    src={task.assignee?.avatar || USERS.alex.avatar}
                    alt="Assignee"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="text-[12px] text-white">
                  {task.assignee?.name || 'Alex Chen'}
                </span>
              </div>
            </div>

            {/* Reporter */}
            <div
              id="meta-field-reporter"
              className="flex items-center justify-between py-1.5 hover:bg-white/[0.02]"
            >
              <span className="text-[11px] font-mono uppercase tracking-wider text-white/40">Reporter</span>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-white/10 border border-white/20 flex items-center justify-center text-[9px] font-bold text-white">
                  SC
                </div>
                <span className="text-[12px] text-white">
                  {task.reporter?.name || 'Sarah Connor'}
                </span>
              </div>
            </div>

            {/* Priority */}
            <div className="relative">
              <div
                id="meta-field-priority"
                onClick={() => setPriorityDropdownOpen(!priorityDropdownOpen)}
                className="flex items-center justify-between py-1.5 hover:bg-white/[0.02] cursor-pointer"
              >
                <span className="text-[11px] font-mono uppercase tracking-wider text-white/40">Priority</span>
                <div
                  className={`flex items-center gap-1.5 px-2 py-0.5 border text-[10px] font-mono uppercase ${
                    task.priority === 'High'
                      ? 'text-[#FF4D00] bg-[#FF4D00]/10 border-[#FF4D00]/30'
                      : task.priority === 'Medium'
                      ? 'text-[#F59E0B] bg-[#F59E0B]/10 border-[#F59E0B]/30'
                      : 'text-white/50 bg-white/5 border-white/10'
                  }`}
                >
                  <span>{task.priority}</span>
                </div>
              </div>

              {priorityDropdownOpen && (
                <div className="absolute right-0 top-8 z-30 w-32 bg-[#141414] border border-white/10 shadow-2xl py-1">
                  {(['High', 'Medium', 'Low'] as TaskPriority[]).map((pr) => (
                    <button
                      key={pr}
                      onClick={() => handlePriorityChange(pr)}
                      className="w-full text-left px-3 py-1.5 text-[11px] font-mono uppercase hover:bg-white/5 text-white/80"
                    >
                      {pr}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Due Date */}
            <div
              id="meta-field-duedate"
              className="flex items-center justify-between py-1.5 hover:bg-white/[0.02]"
            >
              <span className="text-[11px] font-mono uppercase tracking-wider text-white/40">Target</span>
              <span className="text-[11px] font-mono text-white/80">{task.dueDate}</span>
            </div>
          </div>

          {/* Labels Box */}
          <div id="panel-labels-box" className="bg-[#111111] border border-white/10 p-4">
            <div className="flex items-center justify-between mb-3 pb-1 border-b border-white/5">
              <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#FF4D00]">LABELS</span>
              <button
                id="btn-edit-labels"
                onClick={() => setIsAddingLabel(!isAddingLabel)}
                className="text-white/40 hover:text-white cursor-pointer"
                title="Edit Labels"
              >
                <span className="material-symbols-outlined text-[13px]">edit</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {task.labels.map((lbl) => (
                <span
                  key={lbl}
                  className="font-mono text-[10px] px-2 py-0.5 bg-white/5 border border-white/10 text-white/80 flex items-center gap-1 uppercase tracking-wider"
                >
                  <span>{lbl}</span>
                  {isAddingLabel && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveLabel(lbl);
                      }}
                      className="text-white/40 hover:text-[#FF4D00]"
                    >
                      ×
                    </button>
                  )}
                </span>
              ))}

              {isAddingLabel ? (
                <form onSubmit={handleAddLabel} className="inline-flex gap-1 items-center">
                  <input
                    type="text"
                    value={newLabelText}
                    onChange={(e) => setNewLabelText(e.target.value)}
                    placeholder="label..."
                    className="w-16 bg-black border border-white/20 px-1 py-0.5 text-[10px] font-mono text-white"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="text-[10px] bg-white text-black px-1.5 py-0.5 font-bold"
                  >
                    +
                  </button>
                </form>
              ) : (
                <button
                  id="btn-add-label-trigger"
                  onClick={() => setIsAddingLabel(true)}
                  className="font-mono text-[10px] px-2 py-0.5 border border-dashed border-white/20 text-white/40 hover:text-white hover:border-white transition-colors flex items-center gap-0.5 cursor-pointer uppercase"
                >
                  <span>+ Add</span>
                </button>
              )}
            </div>
          </div>

          {/* Linked Google Docs & Architectural Specs */}
          <div id="panel-linked-docs" className="bg-[#111111] border border-white/10 p-4">
            <div className="flex items-center justify-between mb-3 pb-1 border-b border-white/5">
              <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#4285F4] flex items-center gap-1">
                <span className="material-symbols-outlined text-[13px] text-[#4285F4]">description</span>
                GOOGLE DOCS SPEC
              </span>
            </div>

            <div className="space-y-2">
              <a
                href="https://docs.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-[#090909] border border-white/10 hover:border-[#4285F4] transition-colors flex items-center justify-between group block"
              >
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-medium text-white group-hover:text-[#4285F4] truncate">
                    RFC-{task.id}: Technical Architecture Spec
                  </div>
                  <div className="text-[9px] font-mono text-white/40">Google Workspace Document</div>
                </div>
                <span className="material-symbols-outlined text-[14px] text-white/40 group-hover:text-[#4285F4] ml-2">
                  open_in_new
                </span>
              </a>
            </div>
          </div>

          {/* Time Tracking Widget */}
          <div
            id="panel-time-tracking"
            className="bg-[#111111] border border-white/10 p-4 relative"
          >
            <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#FF4D00] mb-2 block">
              EFFORT LOGGED
            </span>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-[28px] font-bold text-white font-sans">
                {task.timeLoggedHours || 12}h {task.timeLoggedMinutes || 30}m
              </span>
            </div>
            <div className="w-full h-1 bg-white/10 overflow-hidden">
              <div
                className="h-full bg-[#FF4D00]"
                style={{
                  width: `${Math.min(
                    100,
                    Math.round(
                      (((task.timeLoggedHours || 12) + (task.timeLoggedMinutes || 30) / 60) /
                        (task.estimatedHours || 16)) *
                        100
                    )
                  )}%`,
                }}
              />
            </div>
            <div className="flex justify-between mt-2 text-[10px] font-mono text-white/40">
              <span>Est. {task.estimatedHours || 16}h</span>
              <span>
                {Math.min(
                  100,
                  Math.round(
                    (((task.timeLoggedHours || 12) + (task.timeLoggedMinutes || 30) / 60) /
                      (task.estimatedHours || 16)) *
                      100
                  )
                )}%
              </span>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
};

