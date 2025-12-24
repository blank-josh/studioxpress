# Podcast Planner Application

A comprehensive podcast production platform for recording, planning, scheduling, and AI-powered scripting to streamline your podcast workflow.

## Features

### Dashboard
Real-time analytics, episode status tracking, upcoming tasks, and performance insights.

### Planning Board
Drag-and-drop episode management with visual workflow tracking from ideation to publication.

### AI Script Generator
Generate podcast scripts with customizable parameters, multiple styles, tone control, and export capabilities.

### Recording Studio
Browser-based audio recording with real-time monitoring, multi-track support, and playback functionality.

### Schedule Management
Interactive calendar with event management, filtering, and scheduling capabilities.

### Guest Management
Comprehensive guest profiles with contact information, availability tracking, and episode history.

### Settings
Application configuration, data export/import, backup and restore, and privacy controls.

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Navigate to `http://localhost:8080`

## Technology Stack

- React 18 with TypeScript
- Vite
- Tailwind CSS with shadcn/ui
- React Router
- MediaRecorder API for audio
- date-fns for date handling
- Lucide React for icons

## Project Structure

```
podcast-planner/
├── src/
│   ├── components/       # UI components
│   ├── hooks/           # Custom React hooks
│   ├── lib/             # Utilities
│   └── layouts/         # Layout components
├── public/              # Static assets
└── package.json
```

## Configuration

### Environment Variables

```env
VITE_APP_NAME=Podcast Planner
VITE_APP_VERSION=1.0.0
```

### Settings

Configure notifications, auto-save, timezone, theme preferences, and data management through the Settings page.

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Data & Privacy

All data is stored locally in your browser. No external servers are used. Full control over data with export/import functionality.

## Deployment

### Vercel
```bash
npm run build
vercel deploy
```

### Netlify
```bash
npm run build
netlify deploy
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

## License

MIT License

## Acknowledgments

- shadcn/ui for UI components
- Lucide for icons
- Tailwind CSS for styling
- React for the framework
