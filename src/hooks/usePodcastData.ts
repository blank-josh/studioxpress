import { useState, useEffect, useCallback } from 'react';
import { storage } from '@/lib/storage';

export interface Episode {
  id: string;
  title: string;
  description: string;
  status: 'ideas' | 'scripting' | 'recording' | 'editing' | 'published';
  priority: 'low' | 'medium' | 'high';
  guest?: string;
  date: string;
  duration?: string;
  script?: string;
  audioUrl?: string;
  downloads?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Guest {
  id: string;
  name: string;
  email: string;
  phone?: string;
  bio: string;
  expertise: string[];
  socialLinks: {
    twitter?: string;
    linkedin?: string;
    website?: string;
  };
  availability: {
    timezone: string;
    preferredDays: string[];
    preferredTimes: string[];
    blackoutDates: string[];
  };
  pastEpisodes: {
    id: string;
    title: string;
    date: string;
    rating: number;
  }[];
  status: 'active' | 'inactive' | 'pending';
  notes: string;
  rating: number;
  lastContact: string;
}

export interface Recording {
  id: string;
  episodeId?: string;
  title: string;
  duration: number;
  audioBlob?: Blob;
  audioUrl?: string;
  tracks: {
    id: string;
    name: string;
    level: number;
    muted: boolean;
  }[];
  createdAt: string;
  status: 'recording' | 'paused' | 'stopped';
}

export interface Script {
  id: string;
  episodeId?: string;
  title: string;
  content: string;
  style: string;
  tone: string;
  audience: string[];
  duration: string;
  createdAt: string;
  updatedAt: string;
  isAIGenerated: boolean;
}

export interface ScheduledEvent {
  id: string;
  title: string;
  type: 'recording' | 'publish' | 'scripting' | 'editing' | 'meeting';
  date: Date;
  time: string;
  duration: number;
  description?: string;
  guest?: string;
  platform?: string;
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
}

export const usePodcastData = () => {
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [guests, setGuests] = useState<Guest[]>([]);
  const [recordings, setRecordings] = useState<Recording[]>([]);
  const [scripts, setScripts] = useState<Script[]>([]);
  const [schedule, setSchedule] = useState<ScheduledEvent[]>([]);
  const [loading, setLoading] = useState(true);

  // Load data from storage on mount
  useEffect(() => {
    const loadData = () => {
      try {
        setEpisodes(storage.getEpisodes());
        setGuests(storage.getGuests());
        setRecordings(storage.getRecordings());
        setScripts(storage.getScripts());
        setSchedule(storage.getSchedule());
        setLoading(false);
      } catch (error) {
        console.error('Error loading data:', error);
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Auto-save when data changes
  useEffect(() => {
    if (!loading) {
      storage.setEpisodes(episodes);
    }
  }, [episodes, loading]);

  useEffect(() => {
    if (!loading) {
      storage.setGuests(guests);
    }
  }, [guests, loading]);

  useEffect(() => {
    if (!loading) {
      storage.setRecordings(recordings);
    }
  }, [recordings, loading]);

  useEffect(() => {
    if (!loading) {
      storage.setScripts(scripts);
    }
  }, [scripts, loading]);

  useEffect(() => {
    if (!loading) {
      storage.setSchedule(schedule);
    }
  }, [schedule, loading]);

  // Episode management
  const addEpisode = useCallback((episode: Omit<Episode, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newEpisode: Episode = {
      ...episode,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setEpisodes(prev => [...prev, newEpisode]);
    return newEpisode;
  }, []);

  const updateEpisode = useCallback((id: string, updates: Partial<Episode>) => {
    setEpisodes(prev => prev.map(episode => 
      episode.id === id 
        ? { ...episode, ...updates, updatedAt: new Date().toISOString() }
        : episode
    ));
  }, []);

  const deleteEpisode = useCallback((id: string) => {
    setEpisodes(prev => prev.filter(episode => episode.id !== id));
  }, []);

  // Guest management
  const addGuest = useCallback((guest: Omit<Guest, 'id' | 'lastContact'>) => {
    const newGuest: Guest = {
      ...guest,
      id: Date.now().toString(),
      lastContact: new Date().toISOString().split('T')[0]
    };
    setGuests(prev => [...prev, newGuest]);
    return newGuest;
  }, []);

  const updateGuest = useCallback((id: string, updates: Partial<Guest>) => {
    setGuests(prev => prev.map(guest => 
      guest.id === id ? { ...guest, ...updates } : guest
    ));
  }, []);

  const deleteGuest = useCallback((id: string) => {
    setGuests(prev => prev.filter(guest => guest.id !== id));
  }, []);

  // Recording management
  const addRecording = useCallback((recording: Omit<Recording, 'id' | 'createdAt'>) => {
    const newRecording: Recording = {
      ...recording,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    setRecordings(prev => [...prev, newRecording]);
    return newRecording;
  }, []);

  const updateRecording = useCallback((id: string, updates: Partial<Recording>) => {
    setRecordings(prev => prev.map(recording => 
      recording.id === id ? { ...recording, ...updates } : recording
    ));
  }, []);

  const deleteRecording = useCallback((id: string) => {
    setRecordings(prev => prev.filter(recording => recording.id !== id));
  }, []);

  // Script management
  const addScript = useCallback((script: Omit<Script, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newScript: Script = {
      ...script,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setScripts(prev => [...prev, newScript]);
    return newScript;
  }, []);

  const updateScript = useCallback((id: string, updates: Partial<Script>) => {
    setScripts(prev => prev.map(script => 
      script.id === id 
        ? { ...script, ...updates, updatedAt: new Date().toISOString() }
        : script
    ));
  }, []);

  const deleteScript = useCallback((id: string) => {
    setScripts(prev => prev.filter(script => script.id !== id));
  }, []);

  // Schedule management
  const addEvent = useCallback((event: Omit<ScheduledEvent, 'id'>) => {
    const newEvent: ScheduledEvent = {
      ...event,
      id: Date.now().toString()
    };
    setSchedule(prev => [...prev, newEvent]);
    return newEvent;
  }, []);

  const updateEvent = useCallback((id: string, updates: Partial<ScheduledEvent>) => {
    setSchedule(prev => prev.map(event => 
      event.id === id ? { ...event, ...updates } : event
    ));
  }, []);

  const deleteEvent = useCallback((id: string) => {
    setSchedule(prev => prev.filter(event => event.id !== id));
  }, []);

  // Data export/import
  const exportData = useCallback(() => {
    storage.exportData();
  }, []);

  const importData = useCallback(async (file: File) => {
    try {
      const data = await storage.importData(file);
      storage.restoreData(data);
      
      // Reload all data
      setEpisodes(storage.getEpisodes());
      setGuests(storage.getGuests());
      setRecordings(storage.getRecordings());
      setScripts(storage.getScripts());
      setSchedule(storage.getSchedule());
      
      return true;
    } catch (error) {
      console.error('Error importing data:', error);
      return false;
    }
  }, []);

  // Clear all data
  const clearAllData = useCallback(() => {
    storage.clear();
    setEpisodes([]);
    setGuests([]);
    setRecordings([]);
    setScripts([]);
    setSchedule([]);
  }, []);

  // Statistics
  const getStats = useCallback(() => {
    return {
      totalEpisodes: episodes.length,
      publishedEpisodes: episodes.filter(e => e.status === 'published').length,
      totalGuests: guests.length,
      activeGuests: guests.filter(g => g.status === 'active').length,
      totalRecordings: recordings.length,
      totalScripts: scripts.length,
      upcomingEvents: schedule.filter(e => e.date >= new Date()).length
    };
  }, [episodes, guests, recordings, scripts, schedule]);

  return {
    // Data
    episodes,
    guests,
    recordings,
    scripts,
    schedule,
    loading,
    
    // Episode methods
    addEpisode,
    updateEpisode,
    deleteEpisode,
    
    // Guest methods
    addGuest,
    updateGuest,
    deleteGuest,
    
    // Recording methods
    addRecording,
    updateRecording,
    deleteRecording,
    
    // Script methods
    addScript,
    updateScript,
    deleteScript,
    
    // Schedule methods
    addEvent,
    updateEvent,
    deleteEvent,
    
    // Data management
    exportData,
    importData,
    clearAllData,
    getStats
  };
};
