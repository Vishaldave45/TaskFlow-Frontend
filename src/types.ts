export type TaskStatus = 'Todo' | 'In Progress' | 'In Review' | 'Done' | 'Planning';
export type TaskPriority = 'Low' | 'Medium' | 'High';

export interface User {
  id: string;
  name: string;
  avatar: string;
  initials: string;
  role: string;
}

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
  assignee?: User;
}

export interface Comment {
  id: string;
  author: User;
  content: string;
  createdAt: string;
  isSystem?: boolean;
}

export interface TaskHistoryItem {
  id: string;
  author: User | { name: string; isSystem: boolean };
  action: string;
  timestamp: string;
  detail?: string;
  badge?: string;
  type?: 'status' | 'comment' | 'label' | 'subtask' | 'create';
}

export interface LinkedGoogleDoc {
  id: string;
  title: string;
  url: string;
  linkedAt: string;
}

export interface Task {
  id: string; // e.g. TSK-842, TASK-8192
  title: string;
  description?: string;
  acceptanceCriteria?: string[];
  codeSnippet?: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignee?: User;
  reporter?: User;
  dueDate: string;
  project: string;
  epic?: string;
  sprint?: string;
  labels: string[];
  subtasks: Subtask[];
  comments: Comment[];
  history: TaskHistoryItem[];
  timeLoggedHours?: number;
  timeLoggedMinutes?: number;
  estimatedHours?: number;
  linkedDocs?: LinkedGoogleDoc[];
}

export interface Project {
  id: string;
  name: string;
  status: 'On Track' | 'At Risk' | 'Completed' | 'Planning';
  statusColor: string;
  dueDate: string;
  completedTasks: number;
  totalTasks: number;
  icon: string;
  category: string;
}

export interface ActivityEvent {
  id: string;
  dateGroup: 'Today' | 'Yesterday' | 'Earlier';
  type: 'comment' | 'status_change' | 'task_created' | 'pr_merged' | 'commit' | 'bug_created';
  author: User;
  targetId?: string;
  targetTitle?: string;
  targetUrl?: string;
  timestamp: string;
  timeAgo: string;
  commentBody?: string;
  oldStatus?: string;
  newStatus?: string;
  priority?: TaskPriority;
  projectName?: string;
  prNumber?: string;
  branch?: string;
  targetBranch?: string;
  extraInfo?: string;
}

export type ViewTab = 'dashboard' | 'backlog' | 'task-detail' | 'activity' | 'sprints' | 'my-work' | 'docs' | 'settings' | 'documentation';
export type TopNavTab = 'dashboard' | 'backlog' | 'sprints' | 'docs';
