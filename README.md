# ⚡ TaskFlow — High-Density Engineering Dashboard & Architecture Hub

<div align="center">

[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Google Docs](https://img.shields.io/badge/Google_Docs-API_v1-4285F4?style=for-the-badge&logo=googledocs&logoColor=white)](https://developers.google.com/docs/api)
[![Firebase](https://img.shields.io/badge/Firebase-Auth_&_Cloud-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

<p align="center">
  <b>A high-throughput, tactile engineering workspace bridging real-time telemetry, issue orchestration, and live Google Workspace architectural specifications.</b>
</p>

[✨ Live Demo](#-live-preview) • [🚀 Quick Start](#-quick-start) • [📐 System Architecture](#-system-architecture) • [📄 Google Docs Hub](#-google-workspace-docs-integration) • [⌨️ Shortcuts](#️-keyboard-shortcuts)

---

</div>

## 📌 Overview

**TaskFlow** is designed for modern engineering organizations that need deep operational visibility, zero-latency backlog triage, and immediate access to technical RFCs without leaving their development workflow. 

Built with **React 19**, **TypeScript**, and **Tailwind CSS v4**, TaskFlow provides a high-density, dark-mode command canvas styled with industrial precision, live metric sliders, interactive real-time stream toggles, and seamless **Google Docs & Drive API** integration.

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          TASKFLOW SYSTEM TOPOLOGY                           │
├─────────────────┬─────────────────────────────┬─────────────────────────────┤
│  COMMAND CORE   │      BACKLOG & SPRINTS      │     WORKSPACE DOCS HUB      │
│  ────────────   │      ─────────────────      │     ──────────────────      │
│  • Velocity SLA │  • Status State Machine     │  • OAuth 2.0 Identity       │
│  • PR Stream    │  • Subtask Tree Resolution  │  • Drive RFC Directory      │
│  • Node Health  │  • Time-Tracking Chrono     │  • Docs V1 Batch Mutations  │
└─────────────────┴─────────────────────────────┴─────────────────────────────┘
```

---

## ✨ Key Features

### 1. 📊 Industrial Engineering Dashboard
- **Real-Time Telemetry**: Real-time burn-down metrics, sprint velocity tracking, and health status monitors.
- **Dynamic Velocity & Capacity Sliders**: Live calculative sliders that compute engineering burn days and reviewer capacity in real time.
- **Node Diagnostics & Stream Controllers**: Instant toggling between live event streaming and snapshot telemetry with feedback states.

### 2. 📋 Sprint & Backlog Issue Tracker
- **State Machine Management**: Seamless status transitions (`BACKLOG`, `TODO`, `IN_PROGRESS`, `IN_REVIEW`, `DONE`).
- **Granular Estimation & Subtasks**: Track points, estimate hours, log time spent, and complete task checklists.
- **Fast Search & Filter**: Instant multi-criteria filtering by priority, label tags, assigned engineer, and sprint milestone.

### 3. 📄 Google Workspace & Docs Integration
- **OAuth 2.0 Single Sign-On**: Secure Firebase & Google Workspace authentication supporting popup verification and graceful dismissal.
- **Live RFC & Technical Spec Reader**: Direct streaming and parsing of remote Google Docs with full structure preservation.
- **Document Generator**: Instantly generate structured RFCs, Sprint Retrospectives, and API Contract specs in Google Drive.
- **Safe Batch Mutation**: Append architectural decisions and commit notes to Google Docs with built-in modal verification safeguards.

### 4. ⚡ Modern Command & Keyboard Palette
- **Universal Palette (`⌘ + K` / `Ctrl + K`)**: Instant search across all tasks, documents, sprints, and system views.
- **Tactile UI Transitions**: Polished micro-interactions, hardware-accelerated animations, and responsive layouts.

---

## 📸 User Interface & Layout Showcase

<div align="center">
  <p><b>High-density industrial design system optimized for dark mode engineering workflows</b></p>
</div>

### 1. 📊 Telemetry Command Dashboard
```
+-----------------------------------------------------------------------------------------+
| [⚡ TASKFLOW]  Sprint 42 [Active]    Velocity: 85 pts    [⌘+K Search]    (● Live Stream) |
+-----------------------------------------------------------------------------------------+
| [LIVE STREAM TOGGLE]       [QUICK DISPATCH FORM]         [VELOCITY TARGET SLIDER]       |
| ● STREAM ACTIVE (PAUSE)    [Input: Audit TLS...] [Send]  [=====o=========] 85 PTS       |
+----------------------------+-----------------------------+------------------------------+
| VELOCITY SLA: 94.2%        | ACTIVE PRS: 12             | TEST COVERAGE: 88.4%         |
| █▓▒░ [====>     ] +14.2%   | 3 Awaiting Architect Review | 142/142 Nodes Passing        |
+----------------------------+-----------------------------+------------------------------+
| SPRINT BURNDOWN CHRONO                                   | NODE HEALTH STATUS           |
|  100 | \                                                 | 🟢 auth-gateway-prod  [99.9%]|
|   50 |   \__.__                                          | 🟢 docs-sync-v1       [99.8%]|
|    0 +----------\----                                    | 🟢 telemetry-pipeline [100% ]|
+----------------------------------------------------------+------------------------------+
```
* **Bento Telemetry Grid**: 4-column responsive layout adapting fluidly from mobile to ultra-wide displays.
* **Interactive Hardware Toggles**: Live state switches, dynamic capacity calculation sliders, and quick action forms.

---

### 2. 📄 Google Workspace & Architecture Hub
```
+------------------------------------+----------------------------------------------------+
| GOOGLE DOCS DIRECTORY (Drive API)  | LIVE SPEC READER & REST APPEND                     |
+------------------------------------+----------------------------------------------------+
| 🔍 [Search Drive documents...]     | RFC-104: Distributed Event Streaming Architecture  |
| ➕ [+ Create New Tech RFC]         | Document ID: 1aBcD_9981 • Rev: 42 • Google Docs v1 |
|                                    | -------------------------------------------------- |
| 📄 RFC-104: Distributed Events     | 1. Abstract & Scope                                |
|    Updated 2h ago by Alex Chen     |    This RFC outlines Kafka & gRPC event delivery   |
| 📄 Sprint 42 Retrospective         | 2. Partitioning Strategy                           |
|    Updated yesterday by Team       |    - Topic: taskflow.telemetry.events              |
| 📄 API Contract: Gateway V2        | 3. Security & Access Rules                         |
+------------------------------------+----------------------------------------------------+
```
* **Master-Detail 2-Pane Workspace**: Left pane lists indexed Google Drive RFC documents; right pane renders parsed live document sections with batch append capabilities.

---

### 3. 📋 High-Density Backlog & Issue Tracker
```
+-----------------------------------------------------------------------------------------+
| [Filters: All Priority ▾] [Assignee: All ▾] [Sprint: 42 ▾]      [+ New Issue (Key: C)]  |
+---------+---------------------------------------------------+----------+---------+------+
| KEY     | TITLE & LABELS                                    | ASSIGNEE | POINTS  | STAT |
+---------+---------------------------------------------------+----------+---------+------+
| TF-101  | Migrate event dispatch pipeline to Kafka topic    | @alex    | 8 pts   | PROG |
| TF-102  | Add OAuth2 scope verification for Google Docs v1  | @sarah   | 5 pts   | DONE |
| TF-103  | Investigate intermittent WebSocket reconnect      | @david   | 3 pts   | TODO |
+---------+---------------------------------------------------+----------+---------+------+
```
* **Instant Keyboard Navigation**: Hotkey triggers (`C` for task creation, `⌘+K` for global search, `1-5` for tab navigation).

---

## 🛠️ Technology Stack

| Layer | Technologies | Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | `React 19`, `React DOM 19` | Concurrent rendering, modern hooks, zero-overhead DOM |
| **Language** | `TypeScript 5.8` | Strict end-to-end type safety and interface contracts |
| **Build & Tooling** | `Vite 6.2`, `esbuild`, `tsx` | Instant HMR, lightning bundle speeds, modern ES module bundling |
| **Styling & Theme** | `Tailwind CSS v4`, `@tailwindcss/vite` | Ultra-fast JIT styling, custom industrial dark theme |
| **Icons & Visuals** | `lucide-react`, Google Material Icons | Crisp vector iconography |
| **Cloud & Identity** | `Firebase v12` (Auth & Firestore) | Client-side Google Identity Services (GIS) & persistence |
| **External APIs** | `Google Docs API v1`, `Google Drive API v3` | Real-time bi-directional workspace synchronization |

---

## 🚀 Quick Start

### Prerequisites

Ensure you have the following installed on your development machine:
- **Node.js**: `v20.0.0` or higher
- **Package Manager**: `npm`, `pnpm`, `yarn`, or `bun`

### 1. Clone the Repository

```bash
git clone https://github.com/your-org/taskflow-dashboard.git
cd taskflow-dashboard
```

### 2. Install Dependencies

```bash
# Using npm
npm install

# Or using Bun
bun install
```

### 3. Configure Environment

Copy the `.env.example` file and supply any relevant credentials:

```bash
cp .env.example .env
```

### 4. Start Development Server

```bash
npm run dev
```

The application will bind to `http://localhost:3000` (or `0.0.0.0:3000`).

### 5. Build for Production

```bash
npm run build
```

---

## 📐 System Architecture

```
                       ┌──────────────────────┐
                       │   Client UI Layer    │
                       │  (React 19 + Vite)   │
                       └──────────┬───────────┘
                                  │
         ┌────────────────────────┼────────────────────────┐
         ▼                        ▼                        ▼
┌──────────────────┐    ┌──────────────────┐    ┌──────────────────────┐
│  State Engine    │    │  Auth Manager    │    │  Google Docs Gateway │
│  (Tasks/Sprints) │    │ (Firebase / GIS) │    │  (Docs V1 / Drive V3)│
└────────┬─────────┘    └────────┬─────────┘    └──────────┬───────────┘
         │                       │                         │
         ▼                       ▼                         ▼
┌──────────────────┐    ┌──────────────────┐    ┌──────────────────────┐
│ Local / Memory   │    │ Google Identity  │    │ Google Cloud         │
│ Synchronizer     │    │ OAuth 2.0 Scope  │    │ REST Endpoints       │
└──────────────────┘    └──────────────────┘    └──────────────────────┘
```

---

## 🔐 Google Workspace & OAuth Permissions

To connect with Google Docs and Google Drive, TaskFlow uses the following official OAuth 2.0 scopes:

```text
https://www.googleapis.com/auth/documents           # Read and write Google Docs
https://www.googleapis.com/auth/documents.readonly  # View Google Docs
https://www.googleapis.com/auth/drive               # Manage Google Drive files
https://www.googleapis.com/auth/drive.file          # Create & edit app-specific files
https://www.googleapis.com/auth/drive.readonly      # Search and browse documents
```

---

## 📂 Project Directory Structure

```
├── .env.example               # Template environment configuration
├── firebase-applet-config.json # Firebase client bootstrap
├── index.html                 # Main HTML5 entry canvas
├── metadata.json              # Platform manifest and permissions
├── package.json               # Node.js dependencies and scripts
├── src/
│   ├── App.tsx                # Primary routing and application shell
│   ├── main.tsx               # DOM bootstrap and entry render
│   ├── types.ts               # Universal TypeScript definitions & data models
│   ├── index.css              # Tailwind CSS imports and custom animations
│   ├── components/
│   │   ├── TopAppBar.tsx      # Global header with status telemetry
│   │   ├── SideNavBar.tsx     # Industrial sidebar navigation
│   │   ├── DashboardView.tsx  # Metrics bento grid and interactive controls
│   │   ├── BacklogView.tsx    # List and table views for issues
│   │   ├── TaskDetailView.tsx # Deep inspection modal with time logs & docs
│   │   ├── GoogleDocsView.tsx # Full Google Workspace Docs hub & RFC reader
│   │   ├── SprintsView.tsx    # Sprint milestones & capacity planner
│   │   ├── ActivityFeedView.tsx # Real-time deployment & PR stream
│   │   ├── MyWorkView.tsx     # Personalized developer focus view
│   │   ├── DocumentationView.tsx # Interactive documentation & README viewer
│   │   ├── CommandPalette.tsx # Global keyboard shortcut engine (⌘+K)
│   │   └── CreateTaskModal.tsx# Rapid task dispatch modal
│   └── lib/
│       ├── googleAuth.ts      # Google OAuth2.0 authentication service
│       └── googleDocsService.ts # Google Docs & Drive REST API client
└── tsconfig.json              # TypeScript compilation specifications
```

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action | Scope |
| :--- | :--- | :--- |
| <kbd>⌘</kbd> + <kbd>K</kbd> / <kbd>Ctrl</kbd> + <kbd>K</kbd> | Open Universal Command Palette | Global |
| <kbd>C</kbd> | Create New Task / Issue | Global |
| <kbd>ESC</kbd> | Dismiss Modal / Close Palette | Active Overlay |
| <kbd>1</kbd> – <kbd>5</kbd> | Quick Navigate Tabs (Dashboard, Backlog, Docs, My Work, Activity) | Navigation |

---

## 🤝 Contributing

Contributions are welcome! Follow these steps to contribute:

1. **Fork the Repository**
2. **Create a Feature Branch** (`git checkout -b feature/amazing-feature`)
3. **Commit your Changes** (`git commit -m 'feat: Add amazing feature'`)
4. **Push to the Branch** (`git push origin feature/amazing-feature`)
5. **Open a Pull Request**

Please ensure all TypeScript checks pass before submitting:
```bash
npm run lint
```

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

<div align="center">

---
**Crafted for High-Performance Engineering Teams** • Built with React 19 & Google Workspace

</div>
