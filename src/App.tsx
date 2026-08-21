/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ViewTab, Task, Project, ActivityEvent, TaskStatus } from './types';
import { INITIAL_PROJECTS, INITIAL_TASKS, INITIAL_ACTIVITIES, USERS } from './mockData';
import { SideNavBar } from './components/SideNavBar';
import { TopAppBar } from './components/TopAppBar';
import { DashboardView } from './components/DashboardView';
import { BacklogView } from './components/BacklogView';
import { TaskDetailView } from './components/TaskDetailView';
import { ActivityFeedView } from './components/ActivityFeedView';
import { SprintsView } from './components/SprintsView';
import { MyWorkView } from './components/MyWorkView';
import { GoogleDocsView } from './components/GoogleDocsView';
import { DocumentationView } from './components/DocumentationView';
import { SettingsView } from './components/SettingsView';
import { CreateTaskModal } from './components/CreateTaskModal';
import { NewProjectModal } from './components/NewProjectModal';
import { CommandPalette } from './components/CommandPalette';
import { NotificationDrawer } from './components/NotificationDrawer';

export default function App() {
  const [currentTab, setCurrentTab] = useState<ViewTab>('dashboard');
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [activities, setActivities] = useState<ActivityEvent[]>(INITIAL_ACTIVITIES);
  const [selectedTaskId, setSelectedTaskId] = useState<string>('TSK-8192');

  // Modals & Drawers state
  const [isCreateTaskOpen, setIsCreateTaskOpen] = useState(false);
  const [isNewProjectOpen, setIsNewProjectOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isNotificationDrawerOpen, setIsNotificationDrawerOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Global Keyboard listener for ⌘K
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSelectTask = (taskId: string) => {
    setSelectedTaskId(taskId);
    setCurrentTab('task-detail');
    setIsMobileMenuOpen(false);
  };

  const handleSelectProject = (projectId: string) => {
    setCurrentTab('backlog');
    setIsMobileMenuOpen(false);
  };

  const handleUpdateTask = (updatedTask: Task) => {
    setTasks((prev) => prev.map((t) => (t.id === updatedTask.id ? updatedTask : t)));
  };

  const handleCreateTask = (newTask: Task) => {
    setTasks((prev) => [newTask, ...prev]);

    // Record activity
    const newAct: ActivityEvent = {
      id: `act-${Date.now()}`,
      dateGroup: 'Today',
      type: 'task_created',
      author: USERS.alex,
      targetId: newTask.id,
      targetTitle: newTask.title,
      projectName: newTask.project || 'Project Alpha',
      priority: newTask.priority,
      timestamp: 'Just now',
      timeAgo: 'Just now',
    };
    setActivities((prev) => [newAct, ...prev]);
  };

  const handleCreateProject = (newProject: Project) => {
    setProjects((prev) => [...prev, newProject]);
  };

  const handleExportData = () => {
    const dataToExport = {
      exportDate: new Date().toISOString(),
      projects,
      tasks,
      activities,
    };
    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `taskflow-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Find active task for detail view
  const activeTask = tasks.find((t) => t.id === selectedTaskId) || tasks[0];

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F0F0F0] flex flex-col font-sans selection:bg-[#FF4D00] selection:text-[#ffffff] relative overflow-x-hidden">
      {/* Background Architectural Right Column Accent & Watermark */}
      <div className="fixed top-0 right-0 w-[280px] h-full bg-[#111111]/60 border-l border-white/5 pointer-events-none z-0 hidden lg:block" />
      <div className="fixed bottom-12 left-6 text-[140px] font-serif italic text-white/[0.02] pointer-events-none select-none z-0 tracking-tighter leading-none hidden md:block">
        TASKFLOW
      </div>

      <div className="flex-1 flex relative z-10">
        {/* Side Navigation Bar */}
        <SideNavBar
          currentTab={currentTab}
          onSelectTab={(tab) => {
            setCurrentTab(tab);
            setIsMobileMenuOpen(false);
          }}
          onOpenCreateTask={() => setIsCreateTaskOpen(true)}
          onOpenNewProject={() => setIsNewProjectOpen(true)}
          projects={projects}
          isMobileOpen={isMobileMenuOpen}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
        />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col md:pl-[240px] min-w-0">
          {/* Top App Bar Header */}
          <TopAppBar
            currentTab={currentTab}
            onSelectTab={setCurrentTab}
            onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
            onToggleNotifications={() => setIsNotificationDrawerOpen(!isNotificationDrawerOpen)}
            onToggleHelp={() => setCurrentTab('documentation')}
            onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            unreadCount={2}
          />

          {/* Content View Routing with top offset for fixed navbar */}
          <div className="pt-14 flex-1">
            {currentTab === 'dashboard' && (
              <DashboardView
                projects={projects}
                activities={activities}
                tasks={tasks}
                onSelectProject={handleSelectProject}
                onSelectTask={handleSelectTask}
                onNavigateTab={setCurrentTab}
                onExport={handleExportData}
              />
            )}

            {currentTab === 'backlog' && (
              <BacklogView
                tasks={tasks}
                onSelectTask={handleSelectTask}
                onOpenCreateTask={() => setIsCreateTaskOpen(true)}
              />
            )}

            {currentTab === 'task-detail' && activeTask && (
              <TaskDetailView
                task={activeTask}
                onBackToBacklog={() => setCurrentTab('backlog')}
                onUpdateTask={handleUpdateTask}
              />
            )}

            {currentTab === 'activity' && (
              <ActivityFeedView
                activities={activities}
                onSelectTask={handleSelectTask}
                onSelectProject={handleSelectProject}
              />
            )}

            {currentTab === 'sprints' && (
              <SprintsView
                tasks={tasks}
                onSelectTask={handleSelectTask}
                onOpenCreateTask={() => setIsCreateTaskOpen(true)}
              />
            )}

            {currentTab === 'my-work' && (
              <MyWorkView tasks={tasks} onSelectTask={handleSelectTask} />
            )}

            {currentTab === 'docs' && <GoogleDocsView />}

            {currentTab === 'documentation' && <DocumentationView />}

            {currentTab === 'settings' && <SettingsView />}
          </div>

          {/* Artistic Flair Editorial Footer */}
          <footer className="mt-auto h-14 px-6 md:px-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[9px] uppercase tracking-[0.25em] text-white/30 relative z-10 gap-2 py-3 sm:py-0 font-mono">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00]" />
              <span>Syncing with Node: 0x4f...8a</span>
            </div>
            <div>TaskFlow Architecture — Engineering in Flux</div>
            <div className="hidden lg:block">Lat: 37.7749 N / Lon: 122.4194 W</div>
          </footer>
        </div>
      </div>

      {/* Global Modals & Drawers */}
      <CreateTaskModal
        isOpen={isCreateTaskOpen}
        onClose={() => setIsCreateTaskOpen(false)}
        onCreateTask={handleCreateTask}
      />

      <NewProjectModal
        isOpen={isNewProjectOpen}
        onClose={() => setIsNewProjectOpen(false)}
        onCreateProject={handleCreateProject}
      />

      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        tasks={tasks}
        projects={projects}
        onSelectTask={handleSelectTask}
        onSelectProject={handleSelectProject}
        onNavigateTab={setCurrentTab}
        onOpenCreateTask={() => setIsCreateTaskOpen(true)}
      />

      <NotificationDrawer
        isOpen={isNotificationDrawerOpen}
        onClose={() => setIsNotificationDrawerOpen(false)}
        onSelectTask={handleSelectTask}
      />
    </div>
  );
}
