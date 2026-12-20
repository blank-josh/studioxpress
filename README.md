<div align="center">

# StudioXpress

### Prerequisites

> Plan, script, record, and organize podcast production from one workspace.

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://react.dev/) [![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/) [![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)](https://vite.dev/)

[Features](#features) • [Tech Stack](#tech-stack) • [Getting Started](#getting-started) • [Project Structure](#project-structure)

</div>
dioXpress

> Plan, script, record, and organize podcast production from one workspace.

StudioXpress is a browser-based podcast production workspace that brings episode planning, guest coordination, scheduling, script drafting, and audio recording into one React application.

## Features

- **Production dashboard** — view episode progress, upcoming work, and production activity.
- **Episode planning board** — organize ideas and track episodes through a visual workflow.
- **AI script generator** — draft podcast scripts with configurable style and tone.
- **Browser recording studio** — capture microphone audio with recording controls, level monitoring, playback, and downloadable recordings.
- **Guest management** — maintain guest profiles and coordinate participation.
- **Scheduling** — plan recording and publishing dates with a calendar interface.
- **Settings** — configure application preferences and data controls.

> Recording requires microphone permission and browser support for the MediaRecorder and Web Audio APIs. Test audio capture in the target browser before relying on it for production sessions.

## Tech stack

- React 18 and TypeScript
- Vite
- Tailwind CSS and shadcn/ui (Radix UI primitives)
- React Router
- MediaRecorder and Web Audio browser APIs
- React Hook Form and Zod
- date-fns and Lucide React

## Getting started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Run locally

```bash
git clone https://github.com/blank-josh/studioxpress.git
cd studioxpress
npm install
npm run dev
```

Open the local URL printed by Vite.

### Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm run type-check` | Run TypeScript checks |

## Project structure

```text
src/
├── components/
│   ├── AIScriptGenerator.tsx
│   ├── Dashboard.tsx
│   ├── GuestManagement.tsx
│   ├── PlanningBoard.tsx
│   ├── RecordingStudio.tsx
│   └── ScheduleCalendar.tsx
├── contexts/
├── hooks/
├── layouts/
├── lib/
└── pages/
```

## Configuration and privacy

- AI script generation may require provider configuration, depending on the current implementation. No API key is included in this repository.
- Do not commit credentials, private guest information, or personal recordings.
- Review the browser storage behavior before using the app for sensitive production material.

## Roadmap

Potential improvements include persistent project storage, a tested export/import workflow, reliable multi-track capture, and end-to-end tests for recording and scheduling.

## License

See the repository's license file for the applicable terms.
