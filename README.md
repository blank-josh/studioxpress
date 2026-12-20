<div align="center">

# StudioXpress

### Plan, produce, and manage your podcast workflow in one workspace.

A podcast production planner that brings episode planning, guest coordination, scheduling, AI-assisted scripting, and browser-based recording into a single application.

[Features](#features) · [Getting Started](#getting-started) · [Tech Stack](#tech-stack) · [Project Structure](#project-structure)

</div>

---

## About

StudioXpress is designed to reduce the overhead of producing a podcast. Instead of managing episode ideas, guest details, recording sessions, and publishing schedules across separate tools, creators can organize the workflow from one dashboard.

## Features

- **Production dashboard** — View episode progress, upcoming tasks, and production activity.
- **Planning board** — Organize episodes visually and move work through the production workflow.
- **AI script generator** — Draft episode scripts with configurable prompts, tone, and style.
- **Recording studio** — Record and preview audio in the browser using the MediaRecorder API.
- **Schedule calendar** — Manage recording sessions, deadlines, and other podcast events.
- **Guest management** — Maintain guest profiles, contact details, availability, and episode associations.
- **Settings and data management** — Configure application preferences and use the available export/import and backup controls.

## Tech Stack

| Area | Technologies |
|---|---|
| Frontend | React 18, TypeScript |
| Build tool | Vite |
| Styling and UI | Tailwind CSS, shadcn/ui, Radix UI |
| Routing | React Router |
| Forms and validation | React Hook Form, Zod |
| Audio | Browser MediaRecorder API |
| Charts and dates | Recharts, date-fns |
| Icons | Lucide React |

## Getting Started

### Prerequisites

- Node.js (18 or later recommended)
- npm

### Installation

```bash
git clone https://github.com/blank-josh/studioxpress.git
cd studioxpress
npm install
npm run dev
```

Open the local URL printed by Vite in your terminal.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm run type-check` | Run TypeScript checks |
| `npm run format` | Format project files with Prettier |

## Project Structure

```text
src/
├── components/
│   ├── AIScriptGenerator.tsx
│   ├── Dashboard.tsx
│   ├── GuestManagement.tsx
│   ├── PlanningBoard.tsx
│   ├── RecordingStudio.tsx
│   ├── ScheduleCalendar.tsx
│   └── Settings.tsx
├── hooks/
├── layouts/
└── lib/
public/
```

The component list above highlights the main product areas; supporting UI components and utilities are also included in the repository.

## Notes

- Audio recording depends on browser support and microphone permission.
- The application is a project build; verify the current implementation and browser behaviour before using it for production recording workflows.
- Do not commit secrets or private user data to the repository.

## Contributing

Issues and pull requests are welcome. For substantial changes, open an issue first to discuss the proposed implementation.

## License

This project is released under the MIT License. See [LICENSE](LICENSE) if present in the repository.

---

<div align="center">
Built to make podcast production easier to plan and manage.
</div>
