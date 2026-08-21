import React, { useState } from 'react';
import { Task, TaskStatus, TaskPriority, User } from '../types';

interface BacklogViewProps {
  tasks: Task[];
  onSelectTask: (taskId: string) => void;
  onOpenCreateTask: () => void;
  onUpdateTaskStatus?: (taskId: string, newStatus: TaskStatus) => void;
}

export const BacklogView: React.FC<BacklogViewProps> = ({
  tasks,
  onSelectTask,
  onOpenCreateTask,
  onUpdateTaskStatus,
}) => {
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedPriority, setSelectedPriority] = useState<string>('All');
  const [selectedAssignee, setSelectedAssignee] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'list' | 'board'>('list');
  const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);
  const [priorityDropdownOpen, setPriorityDropdownOpen] = useState(false);
  const [assigneeDropdownOpen, setAssigneeDropdownOpen] = useState(false);

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    if (selectedStatus !== 'All' && task.status !== selectedStatus) return false;
    if (selectedPriority !== 'All' && task.priority !== selectedPriority) return false;
    if (selectedAssignee !== 'All') {
      if (selectedAssignee === 'Unassigned' && task.assignee) return false;
      if (selectedAssignee !== 'Unassigned' && task.assignee?.name !== selectedAssignee) return false;
    }
    return true;
  });

  const clearFilters = () => {
    setSelectedStatus('All');
    setSelectedPriority('All');
    setSelectedAssignee('All');
  };

  const hasActiveFilters =
    selectedStatus !== 'All' || selectedPriority !== 'All' || selectedAssignee !== 'All';

  // Kanban columns
  const boardColumns: { status: TaskStatus; label: string; dotColor: string }[] = [
    { status: 'Todo', label: 'Todo', dotColor: 'bg-white/40' },
    { status: 'In Progress', label: 'In Progress', dotColor: 'bg-[#FF4D00]' },
    { status: 'Done', label: 'Done', dotColor: 'bg-[#22C55E]' },
  ];

  return (
    <main
      id="backlog-canvas"
      className="max-w-[1300px] mx-auto px-4 md:px-8 py-6 flex flex-col gap-6 font-sans min-h-screen relative"
    >
      {/* Context Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#FF4D00] mb-1 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-[#FF4D00]" />
            <span>MODULE 02 // ISSUE REGISTRY</span>
          </div>
          <h1 className="text-[32px] md:text-[40px] leading-tight font-serif italic text-[#F0F0F0] font-normal tracking-tight">
            Backlog & Specifications
          </h1>
          <p className="text-[13px] text-white/50 mt-1">
            Prioritized engineering task queue across Sprint 42 and active milestone pipelines.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            id="btn-create-task-main"
            onClick={onOpenCreateTask}
            className="h-9 px-4 bg-white text-black text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-[#FF4D00] hover:text-white transition-colors duration-150 flex items-center gap-2 cursor-pointer shadow-sm active:scale-[0.98]"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            <span>Create Task</span>
          </button>
        </div>
      </div>

      {/* Advanced Filter Bar */}
      <div
        id="filter-bar"
        className="bg-[#111111] border border-white/10 p-2.5 flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex flex-wrap items-center gap-2 relative">
          {/* Filter Dropdown: Status */}
          <div className="relative">
            <button
              id="filter-dropdown-status"
              onClick={() => {
                setStatusDropdownOpen(!statusDropdownOpen);
                setPriorityDropdownOpen(false);
                setAssigneeDropdownOpen(false);
              }}
              className={`h-8 px-3 bg-white/[0.03] border flex items-center gap-1.5 hover:bg-white/[0.08] transition-colors group cursor-pointer text-[10px] uppercase tracking-[0.15em] font-medium ${
                selectedStatus !== 'All' ? 'text-white border-[#FF4D00] bg-[#FF4D00]/10' : 'text-white/60 border-white/10'
              }`}
            >
              <span>{selectedStatus === 'All' ? 'Status' : `Status: ${selectedStatus}`}</span>
              <span className="material-symbols-outlined text-[15px] text-white/40">
                arrow_drop_down
              </span>
            </button>

            {statusDropdownOpen && (
              <div className="absolute top-9 left-0 z-30 w-44 bg-[#141414] border border-white/10 shadow-2xl py-1">
                {['All', 'Todo', 'In Progress', 'Done'].map((st) => (
                  <button
                    key={st}
                    onClick={() => {
                      setSelectedStatus(st);
                      setStatusDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-[11px] hover:bg-white/5 flex items-center justify-between cursor-pointer ${
                      selectedStatus === st ? 'text-[#FF4D00] font-semibold' : 'text-white/70'
                    }`}
                  >
                    <span>{st === 'All' ? 'All Statuses' : st}</span>
                    {selectedStatus === st && (
                      <span className="material-symbols-outlined text-[14px] text-[#FF4D00]">
                        check
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Filter Dropdown: Priority */}
          <div className="relative">
            <button
              id="filter-dropdown-priority"
              onClick={() => {
                setPriorityDropdownOpen(!priorityDropdownOpen);
                setStatusDropdownOpen(false);
                setAssigneeDropdownOpen(false);
              }}
              className={`h-8 px-3 bg-white/[0.03] border flex items-center gap-1.5 hover:bg-white/[0.08] transition-colors group cursor-pointer text-[10px] uppercase tracking-[0.15em] font-medium ${
                selectedPriority !== 'All' ? 'text-white border-[#FF4D00] bg-[#FF4D00]/10' : 'text-white/60 border-white/10'
              }`}
            >
              <span>{selectedPriority === 'All' ? 'Priority' : `Priority: ${selectedPriority}`}</span>
              <span className="material-symbols-outlined text-[15px] text-white/40">
                arrow_drop_down
              </span>
            </button>

            {priorityDropdownOpen && (
              <div className="absolute top-9 left-0 z-30 w-40 bg-[#141414] border border-white/10 shadow-2xl py-1">
                {['All', 'High', 'Medium', 'Low'].map((pr) => (
                  <button
                    key={pr}
                    onClick={() => {
                      setSelectedPriority(pr);
                      setPriorityDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-[11px] hover:bg-white/5 flex items-center justify-between cursor-pointer ${
                      selectedPriority === pr ? 'text-[#FF4D00] font-semibold' : 'text-white/70'
                    }`}
                  >
                    <span>{pr === 'All' ? 'All Priorities' : pr}</span>
                    {selectedPriority === pr && (
                      <span className="material-symbols-outlined text-[14px] text-[#FF4D00]">
                        check
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Filter Dropdown: Assignee */}
          <div className="relative">
            <button
              id="filter-dropdown-assignee"
              onClick={() => {
                setAssigneeDropdownOpen(!assigneeDropdownOpen);
                setStatusDropdownOpen(false);
                setPriorityDropdownOpen(false);
              }}
              className={`h-8 px-3 bg-white/[0.03] border flex items-center gap-1.5 hover:bg-white/[0.08] transition-colors group cursor-pointer text-[10px] uppercase tracking-[0.15em] font-medium ${
                selectedAssignee !== 'All' ? 'text-white border-[#FF4D00] bg-[#FF4D00]/10' : 'text-white/60 border-white/10'
              }`}
            >
              <span>{selectedAssignee === 'All' ? 'Assignee' : selectedAssignee}</span>
              <span className="material-symbols-outlined text-[15px] text-white/40">
                arrow_drop_down
              </span>
            </button>

            {assigneeDropdownOpen && (
              <div className="absolute top-9 left-0 z-30 w-48 bg-[#141414] border border-white/10 shadow-2xl py-1">
                {['All', 'Alex Chen', 'Sarah Connor', 'Sarah Jenkins', 'Michael O.', 'Unassigned'].map(
                  (asgn) => (
                    <button
                      key={asgn}
                      onClick={() => {
                        setSelectedAssignee(asgn);
                        setAssigneeDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-[11px] hover:bg-white/5 flex items-center justify-between cursor-pointer ${
                        selectedAssignee === asgn ? 'text-[#FF4D00] font-semibold' : 'text-white/70'
                      }`}
                    >
                      <span>{asgn}</span>
                      {selectedAssignee === asgn && (
                        <span className="material-symbols-outlined text-[14px] text-[#FF4D00]">
                          check
                        </span>
                      )}
                    </button>
                  )
                )}
              </div>
            )}
          </div>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <>
              <div className="w-[1px] h-4 bg-white/10 mx-1" />
              <button
                id="btn-clear-filters"
                onClick={clearFilters}
                className="h-8 px-2 flex items-center gap-1 text-[10px] uppercase tracking-wider text-[#FF4D00] hover:bg-white/5 transition-colors cursor-pointer"
                title="Clear Filters"
              >
                <span className="material-symbols-outlined text-[14px]">filter_alt_off</span>
                <span>Reset</span>
              </button>
            </>
          )}
        </div>

        {/* View Toggle: List vs Board */}
        <div className="flex items-center bg-white/[0.03] border border-white/10 p-0.5 ml-auto">
          <button
            id="toggle-view-list"
            onClick={() => setViewMode('list')}
            className={`px-3 h-7 text-[10px] uppercase tracking-[0.2em] font-medium flex items-center gap-1 cursor-pointer transition-colors ${
              viewMode === 'list'
                ? 'bg-white text-black font-bold'
                : 'text-white/50 hover:text-white'
            }`}
          >
            <span className="material-symbols-outlined text-[14px]">list</span>
            <span>List</span>
          </button>
          <button
            id="toggle-view-board"
            onClick={() => setViewMode('board')}
            className={`px-3 h-7 text-[10px] uppercase tracking-[0.2em] font-medium flex items-center gap-1 cursor-pointer transition-colors ${
              viewMode === 'board'
                ? 'bg-white text-black font-bold'
                : 'text-white/50 hover:text-white'
            }`}
          >
            <span className="material-symbols-outlined text-[14px]">view_kanban</span>
            <span>Board</span>
          </button>
        </div>
      </div>

      {/* LIST VIEW */}
      {viewMode === 'list' && (
        <div className="flex flex-col bg-[#111111] border border-white/10 overflow-hidden">
          {/* Table Header */}
          <div className="hidden md:grid grid-cols-12 gap-2 px-4 py-3 border-b border-white/10 text-white/40 text-[9px] font-mono tracking-[0.25em] font-medium uppercase select-none bg-[#0D0D0D]">
            <div className="col-span-1">ID</div>
            <div className="col-span-5">TITLE // SPECIFICATION</div>
            <div className="col-span-2">STATUS</div>
            <div className="col-span-1 text-center">PRIORITY</div>
            <div className="col-span-1 text-center">OWNER</div>
            <div className="col-span-2 text-right">TARGET DATE</div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-white/5">
            {filteredTasks.length === 0 ? (
              <div className="p-12 text-center text-white/40 text-[13px] font-mono">
                No tasks match current filter parameters.{' '}
                <button
                  onClick={clearFilters}
                  className="text-[#FF4D00] hover:underline ml-1 cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              filteredTasks.map((task) => {
                const isDone = task.status === 'Done';
                const isOverdue = task.dueDate.includes('2023') && !isDone;

                return (
                  <div
                    key={task.id}
                    id={`task-row-${task.id}`}
                    onClick={() => onSelectTask(task.id)}
                    className="group grid grid-cols-1 md:grid-cols-12 gap-y-2 md:gap-2 px-4 py-3 hover:bg-white/[0.02] transition-colors items-center cursor-pointer"
                  >
                    {/* ID */}
                    <div
                      className={`col-span-1 font-mono text-[11px] text-white/40 group-hover:text-[#FF4D00] transition-colors ${
                        isDone ? 'line-through opacity-40' : ''
                      }`}
                    >
                      {task.id}
                    </div>

                    {/* Title */}
                    <div
                      className={`col-span-1 md:col-span-5 flex flex-col justify-center ${
                        isDone ? 'opacity-50' : ''
                      }`}
                    >
                      <span
                        className={`text-[13px] text-white/90 group-hover:text-white transition-colors font-medium tracking-wide ${
                          isDone ? 'line-through' : ''
                        }`}
                      >
                        {task.title}
                      </span>
                      {/* Mobile metadata snippet */}
                      <span className="md:hidden text-[11px] font-mono text-white/40 mt-1 flex items-center gap-2">
                        <span
                          className={
                            task.status === 'In Progress'
                              ? 'text-[#FF4D00]'
                              : task.status === 'Done'
                              ? 'text-[#22C55E]'
                              : 'text-white/40'
                          }
                        >
                          {task.status}
                        </span>
                        <span>•</span>
                        <span>{task.priority}</span>
                        <span>•</span>
                        <span>{task.dueDate}</span>
                      </span>
                    </div>

                    {/* Status badge */}
                    <div className="hidden md:flex col-span-2 items-center">
                      <div
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[10px] uppercase font-mono border ${
                          task.status === 'In Progress'
                            ? 'bg-[#FF4D00]/10 border-[#FF4D00]/40 text-[#FF4D00]'
                            : task.status === 'Done'
                            ? 'bg-[#22C55E]/10 border-[#22C55E]/40 text-[#22C55E]'
                            : 'bg-white/5 border-white/10 text-white/50'
                        }`}
                      >
                        <div
                          className={`w-1 h-1 rounded-full ${
                            task.status === 'In Progress'
                              ? 'bg-[#FF4D00]'
                              : task.status === 'Done'
                              ? 'bg-[#22C55E]'
                              : 'bg-white/40'
                          }`}
                        />
                        <span>{task.status}</span>
                      </div>
                    </div>

                    {/* Priority */}
                    <div className="hidden md:flex col-span-1 justify-center">
                      {task.priority === 'High' ? (
                        <span
                          className="font-mono text-[10px] text-[#FF4D00] border border-[#FF4D00]/30 bg-[#FF4D00]/10 px-1.5 py-0.5 uppercase"
                          title="High Priority"
                        >
                          HIGH
                        </span>
                      ) : task.priority === 'Medium' ? (
                        <span
                          className="font-mono text-[10px] text-[#F59E0B] border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-1.5 py-0.5 uppercase"
                          title="Medium Priority"
                        >
                          MED
                        </span>
                      ) : (
                        <span
                          className="font-mono text-[10px] text-white/40 border border-white/10 px-1.5 py-0.5 uppercase"
                          title="Low Priority"
                        >
                          LOW
                        </span>
                      )}
                    </div>

                    {/* Assignee */}
                    <div className="hidden md:flex col-span-1 justify-center">
                      {task.assignee ? (
                        <div
                          className="w-5 h-5 overflow-hidden border border-white/20 bg-[#141414]"
                          title={task.assignee.name}
                        >
                          <img
                            src={task.assignee.avatar}
                            alt={task.assignee.name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      ) : (
                        <div
                          className="w-5 h-5 border border-white/10 bg-white/5 flex items-center justify-center text-[9px] font-mono text-white/40"
                          title="Unassigned"
                        >
                          -
                        </div>
                      )}
                    </div>

                    {/* Due Date */}
                    <div
                      className={`hidden md:flex col-span-2 justify-end font-mono text-[11px] ${
                        isOverdue
                          ? 'text-[#FF4D00]'
                          : isDone
                          ? 'text-white/30'
                          : 'text-white/50'
                      }`}
                    >
                      {task.dueDate}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* BOARD VIEW (KANBAN) */}
      {viewMode === 'board' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {boardColumns.map((col) => {
            const colTasks = filteredTasks.filter((t) => t.status === col.status);

            return (
              <div
                key={col.status}
                id={`kanban-col-${col.status.toLowerCase().replace(/\s+/g, '-')}`}
                className="bg-[#111111] border border-white/10 p-4 flex flex-col gap-4 min-h-[500px]"
              >
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full ${col.dotColor}`} />
                    <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-white">
                      {col.label}
                    </h3>
                    <span className="text-[9px] font-mono text-white/50 bg-white/5 border border-white/10 px-1.5 py-0.5">
                      {colTasks.length}
                    </span>
                  </div>
                  <button
                    onClick={onOpenCreateTask}
                    className="text-white/40 hover:text-white p-1 hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px]">add</span>
                  </button>
                </div>

                <div className="flex flex-col gap-3 flex-1">
                  {colTasks.map((task) => (
                    <div
                      key={task.id}
                      onClick={() => onSelectTask(task.id)}
                      className="bg-[#141414] border border-white/10 hover:border-[#FF4D00]/50 p-4 cursor-pointer transition-all flex flex-col gap-2.5 group hover:bg-[#181818]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] text-white/40 group-hover:text-[#FF4D00] transition-colors">
                          {task.id}
                        </span>
                        {task.priority === 'High' ? (
                          <span className="text-[#FF4D00] text-[9px] font-mono uppercase bg-[#FF4D00]/10 border border-[#FF4D00]/30 px-1.5 py-0.5">
                            HIGH
                          </span>
                        ) : (
                          <span className="text-white/40 text-[9px] font-mono uppercase">
                            {task.priority}
                          </span>
                        )}
                      </div>

                      <h4 className="text-[13px] leading-snug text-white/90 group-hover:text-white font-medium">
                        {task.title}
                      </h4>

                      {task.labels && task.labels.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-1">
                          {task.labels.slice(0, 2).map((lbl) => (
                            <span
                              key={lbl}
                              className="font-mono text-[9px] px-1.5 py-0.5 bg-white/5 text-white/40 border border-white/5 uppercase"
                            >
                              {lbl}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-2 border-t border-white/5 text-[10px] text-white/40 mt-1 font-mono">
                        <span>{task.dueDate}</span>
                        {task.assignee ? (
                          <div className="w-4 h-4 overflow-hidden border border-white/20">
                            <img
                              src={task.assignee.avatar}
                              alt={task.assignee.name}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        ) : (
                          <span>-</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
};

