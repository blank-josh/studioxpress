// Local storage utilities for data persistence
export const STORAGE_KEYS = {
  EPISODES: 'podcast_episodes',
  GUESTS: 'podcast_guests',
  RECORDINGS: 'podcast_recordings',
  SCRIPTS: 'podcast_scripts',
  SCHEDULE: 'podcast_schedule',
  SETTINGS: 'podcast_settings'
} as const;

export interface StoredData {
  episodes: any[];
  guests: any[];
  recordings: any[];
  scripts: any[];
  schedule: any[];
  settings: any;
}

export const storage = {
  // Generic storage methods
  get<T>(key: string, defaultValue: T): T {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error(`Error reading from localStorage for key ${key}:`, error);
      return defaultValue;
    }
  },

  set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error writing to localStorage for key ${key}:`, error);
    }
  },

  remove(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing from localStorage for key ${key}:`, error);
    }
  },

  clear(): void {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  },

  // Specific data methods
  getEpisodes() {
    return this.get(STORAGE_KEYS.EPISODES, []);
  },

  setEpisodes(episodes: any[]) {
    this.set(STORAGE_KEYS.EPISODES, episodes);
  },

  getGuests() {
    return this.get(STORAGE_KEYS.GUESTS, []);
  },

  setGuests(guests: any[]) {
    this.set(STORAGE_KEYS.GUESTS, guests);
  },

  getRecordings() {
    return this.get(STORAGE_KEYS.RECORDINGS, []);
  },

  setRecordings(recordings: any[]) {
    this.set(STORAGE_KEYS.RECORDINGS, recordings);
  },

  getScripts() {
    return this.get(STORAGE_KEYS.SCRIPTS, []);
  },

  setScripts(scripts: any[]) {
    this.set(STORAGE_KEYS.SCRIPTS, scripts);
  },

  getSchedule() {
    return this.get(STORAGE_KEYS.SCHEDULE, []);
  },

  setSchedule(schedule: any[]) {
    this.set(STORAGE_KEYS.SCHEDULE, schedule);
  },

  getSettings() {
    return this.get(STORAGE_KEYS.SETTINGS, {
      theme: 'dark',
      notifications: true,
      autoSave: true,
      defaultRecordingQuality: 'high',
      defaultScriptStyle: 'conversational',
      timezone: 'PST'
    });
  },

  setSettings(settings: any) {
    this.set(STORAGE_KEYS.SETTINGS, settings);
  },

  // Export/Import functionality
  exportData() {
    const data: StoredData = {
      episodes: this.getEpisodes(),
      guests: this.getGuests(),
      recordings: this.getRecordings(),
      scripts: this.getScripts(),
      schedule: this.getSchedule(),
      settings: this.getSettings()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `podcast-data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  importData(file: File): Promise<StoredData> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target?.result as string);
          resolve(data);
        } catch (error) {
          reject(new Error('Invalid file format'));
        }
      };
      reader.onerror = () => reject(new Error('Error reading file'));
      reader.readAsText(file);
    });
  },

  restoreData(data: StoredData) {
    if (data.episodes) this.setEpisodes(data.episodes);
    if (data.guests) this.setGuests(data.guests);
    if (data.recordings) this.setRecordings(data.recordings);
    if (data.scripts) this.setScripts(data.scripts);
    if (data.schedule) this.setSchedule(data.schedule);
    if (data.settings) this.setSettings(data.settings);
  }
};
