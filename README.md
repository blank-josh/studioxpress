# 🎙️ Podcast Planner Application

A comprehensive podcast production platform that integrates recording, planning, scheduling, and AI-powered scripting capabilities to streamline the entire podcast creation workflow from ideation to publication.

## ✨ Features

### 📊 **Dashboard**
- Real-time analytics and metrics
- Episode status tracking with progress indicators
- Upcoming tasks with priority levels
- Quick navigation to all sections
- Performance insights and statistics

### 📋 **Planning Board**
- Drag-and-drop episode management
- Visual workflow tracking (Ideas → Scripting → Recording → Editing)
- Interactive episode cards with guest info and dates
- Priority indicators and status management
- Add/Edit/Delete episodes with comprehensive forms

### 🤖 **AI Script Generator**
- AI-powered script generation with customizable parameters
- Multiple script styles (conversational, educational, interview, storytelling)
- Tone and audience targeting
- Script history with version management
- Export functionality (copy, download)
- Regeneration capabilities for multiple variations

### 🎤 **Recording Studio**
- Real-time audio recording with MediaRecorder API
- Live audio level monitoring with visual feedback
- Multi-track recording support
- Recording controls (start, stop, pause, resume)
- Playback functionality for recorded sessions
- Audio settings with volume control and mute
- Recording history with download capabilities

### 📅 **Schedule Management**
- Interactive calendar with month/week/day views
- Event management with comprehensive forms
- Filtering and search capabilities
- Upcoming events sidebar with quick actions
- Event statistics and analytics
- Drag-and-drop scheduling

### 👥 **Guest Management**
- Comprehensive guest profiles with contact info
- Social media integration (Twitter, LinkedIn, Website)
- Availability tracking with timezone support
- Past episode history with ratings
- Search and filtering capabilities
- Guest statistics and analytics

### ⚙️ **Settings & Data Management**
- Application settings (notifications, auto-save, timezone)
- Appearance preferences (theme, default styles)
- Data export/import functionality
- Privacy & security information
- Backup and restore capabilities

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd script-cast-pro
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
npm run dev
```

4. **Open your browser**
   Navigate to `http://localhost:8080`

### Build for Production

```bash
npm run build
```

## 🛠️ Technology Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + shadcn/ui
- **Routing**: React Router
- **State Management**: React Query + Custom Hooks
- **Audio Processing**: MediaRecorder API + Web Audio API
- **Drag & Drop**: @dnd-kit
- **Date Handling**: date-fns
- **Icons**: Lucide React

## 📁 Project Structure

```
script-cast-pro/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Dashboard.tsx       # Enhanced dashboard
│   │   ├── PlanningBoard.tsx   # Drag-and-drop planning
│   │   ├── AIScriptGenerator.tsx # AI script generation
│   │   ├── RecordingStudio.tsx # Audio recording
│   │   ├── ScheduleCalendar.tsx # Calendar management
│   │   ├── GuestManagement.tsx # Guest management
│   │   └── Settings.tsx        # Application settings
│   ├── pages/              # Page components
│   ├── hooks/              # Custom React hooks
│   │   └── usePodcastData.ts  # Data management hook
│   ├── lib/                # Utility libraries
│   │   └── storage.ts         # Local storage utilities
│   ├── layouts/            # Layout components
│   └── assets/             # Static assets
├── public/                 # Public assets
└── package.json           # Dependencies
```

## 🎯 Key Features

### **Complete Workflow Management**
- Episode planning from idea to publication
- Visual workflow tracking with drag-and-drop
- Status management and progress tracking

### **AI-Powered Script Generation**
- Customizable script parameters
- Multiple styles and tones
- Script history and versioning
- Export capabilities

### **Professional Recording Studio**
- Real-time audio recording
- Multi-track support
- Live audio monitoring
- Recording history and playback

### **Advanced Scheduling**
- Calendar-based episode planning
- Event management and filtering
- Upcoming events tracking
- Statistics and analytics

### **Guest Management System**
- Comprehensive guest profiles
- Social media integration
- Availability tracking
- Past episode history

### **Data Persistence**
- Local storage with backup/restore
- Export/import functionality
- Auto-save capabilities
- Data validation and error handling

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
VITE_APP_NAME=Podcast Planner
VITE_APP_VERSION=1.0.0
```

### Settings
Access the Settings page to configure:
- Notifications preferences
- Auto-save settings
- Default timezone
- Theme preferences
- Data management options

## 📱 Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 🔒 Privacy & Security

- **Local Storage**: All data is stored locally in your browser
- **No External Servers**: No data is sent to external services
- **Audio Processing**: All audio processing happens locally
- **Data Export**: Full control over your data with export/import

## 🚀 Deployment

### Vercel
```bash
npm run build
# Deploy to Vercel
```

### Netlify
```bash
npm run build
# Deploy to Netlify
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

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the beautiful UI components
- [Lucide](https://lucide.dev/) for the icon library
- [Tailwind CSS](https://tailwindcss.com/) for the styling framework
- [React](https://reactjs.org/) for the frontend framework

## 📞 Support

For support, email support@podcastplanner.com or create an issue in the repository.

---

**Built with ❤️ for podcast creators everywhere**