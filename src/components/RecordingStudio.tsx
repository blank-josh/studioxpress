import { useState, useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { Mic, Square, Pause, Play, SkipBack, SkipForward, Download, Upload, Settings, Volume2, VolumeX } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import RecordingTest from "./RecordingTest";

interface AudioTrack {
  id: string;
  name: string;
  level: number;
  muted: boolean;
  recording: boolean;
  audioBlob?: Blob;
  audioUrl?: string;
}

interface RecordingSession {
  id: string;
  startTime: Date;
  duration: number;
  tracks: AudioTrack[];
  status: 'recording' | 'paused' | 'stopped';
}

const RecordingStudio = () => {
  const { toast } = useToast();
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackTime, setPlaybackTime] = useState(0);
  const [volume, setVolume] = useState([50]);
  const [isMuted, setIsMuted] = useState(false);
  
  const [tracks, setTracks] = useState<AudioTrack[]>([
    { id: '1', name: 'Host', level: 0, muted: false, recording: false },
    { id: '2', name: 'Guest', level: 0, muted: false, recording: false },
  ]);
  
  const [recordingSession, setRecordingSession] = useState<RecordingSession | null>(null);
  const [recordings, setRecordings] = useState<RecordingSession[]>([]);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Check for microphone permission on component mount
    const checkMicrophonePermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach(track => track.stop());
        toast({
          title: "Microphone Ready",
          description: "Microphone access is available for recording.",
        });
      } catch (error) {
        console.error('Microphone permission denied:', error);
        toast({
          title: "Microphone Access Required",
          description: "Please allow microphone access to use the recording feature.",
          variant: "destructive"
        });
      }
    };

    checkMicrophonePermission();

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const startRecording = async () => {
    try {
      // Request microphone permission
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
          sampleRate: 44100
        } 
      });
      
      streamRef.current = stream;
      
      // Set up audio context for level monitoring
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const analyser = audioContext.createAnalyser();
      const source = audioContext.createMediaStreamSource(stream);
      source.connect(analyser);
      
      audioContextRef.current = audioContext;
      analyserRef.current = analyser;
      
      // Set up MediaRecorder with fallback options
      let mediaRecorder: MediaRecorder;
      const options = [
        { mimeType: 'audio/webm;codecs=opus' },
        { mimeType: 'audio/webm' },
        { mimeType: 'audio/mp4' },
        { mimeType: 'audio/wav' }
      ];
      
      for (const option of options) {
        if (MediaRecorder.isTypeSupported(option.mimeType)) {
          mediaRecorder = new MediaRecorder(stream, option);
          break;
        }
      }
      
      if (!mediaRecorder!) {
        mediaRecorder = new MediaRecorder(stream);
      }
      
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];
      
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };
      
      mediaRecorder.onstop = () => {
        if (audioChunksRef.current.length > 0) {
          const audioBlob = new Blob(audioChunksRef.current, { 
            type: mediaRecorder.mimeType || 'audio/webm' 
          });
          const audioUrl = URL.createObjectURL(audioBlob);
          
          const newSession: RecordingSession = {
            id: Date.now().toString(),
            startTime: new Date(),
            duration: recordingTime,
            tracks: tracks.map(track => ({
              ...track,
              audioBlob,
              audioUrl
            })),
            status: 'stopped'
          };
          
          setRecordings(prev => [newSession, ...prev]);
          setRecordingSession(newSession);
          
          toast({
            title: "Recording Saved",
            description: "Your recording has been saved successfully.",
          });
        }
      };
      
      mediaRecorder.onerror = (event) => {
        console.error('MediaRecorder error:', event);
        toast({
          title: "Recording Error",
          description: "An error occurred during recording.",
          variant: "destructive"
        });
      };
      
      mediaRecorder.start(1000); // Collect data every second
      setIsRecording(true);
      setIsPaused(false);
      
      // Start timer
      intervalRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
      
      // Start level monitoring
      monitorAudioLevels();
      
      toast({
        title: "Recording Started",
        description: "Recording is now in progress.",
      });
      
    } catch (error) {
      console.error('Error starting recording:', error);
      toast({
        title: "Recording Failed",
        description: "Could not access microphone. Please check permissions and try again.",
        variant: "destructive"
      });
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      try {
        mediaRecorderRef.current.stop();
        setIsRecording(false);
        setIsPaused(false);
        
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
        
        if (streamRef.current) {
          streamRef.current.getTracks().forEach(track => track.stop());
        }
        
        if (audioContextRef.current) {
          audioContextRef.current.close();
        }
        
        toast({
          title: "Recording Stopped",
          description: "Recording has been stopped and saved.",
        });
      } catch (error) {
        console.error('Error stopping recording:', error);
        toast({
          title: "Error",
          description: "Failed to stop recording properly.",
          variant: "destructive"
        });
      }
    }
  };

  const pauseRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      try {
        if (isPaused) {
          mediaRecorderRef.current.resume();
          setIsPaused(false);
          intervalRef.current = setInterval(() => {
            setRecordingTime(prev => prev + 1);
          }, 1000);
          toast({
            title: "Recording Resumed",
            description: "Recording has been resumed.",
          });
        } else {
          mediaRecorderRef.current.pause();
          setIsPaused(true);
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
          }
          toast({
            title: "Recording Paused",
            description: "Recording has been paused.",
          });
        }
      } catch (error) {
        console.error('Error pausing/resuming recording:', error);
        toast({
          title: "Error",
          description: "Failed to pause/resume recording.",
          variant: "destructive"
        });
      }
    }
  };

  const playRecording = () => {
    if (recordingSession?.tracks[0]?.audioUrl) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      
      const audio = new Audio(recordingSession.tracks[0].audioUrl);
      audioRef.current = audio;
      audio.play();
      setIsPlaying(true);
      
      audio.onended = () => {
        setIsPlaying(false);
        setPlaybackTime(0);
      };
    }
  };

  const stopPlayback = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
      setPlaybackTime(0);
    }
  };

  const monitorAudioLevels = () => {
    if (!analyserRef.current) return;
    
    const analyser = analyserRef.current;
    const dataArray = new Uint8Array(analyser.frequencyBinCount);
    
    const updateLevels = () => {
      if (!isRecording || !analyserRef.current) {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
        return;
      }
      
      try {
        analyser.getByteFrequencyData(dataArray);
        const average = dataArray.reduce((sum, value) => sum + value, 0) / dataArray.length;
        const level = Math.round((average / 255) * 100);
        
        setTracks(prev => prev.map(track => 
          track.id === '1' ? { ...track, level } : track
        ));
        
        animationFrameRef.current = requestAnimationFrame(updateLevels);
      } catch (error) {
        console.error('Error monitoring audio levels:', error);
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
      }
    };
    
    updateLevels();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const downloadRecording = (session: RecordingSession) => {
    if (session.tracks[0]?.audioBlob) {
      try {
        const url = URL.createObjectURL(session.tracks[0].audioBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `recording-${session.id}.webm`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        toast({
          title: "Download Started",
          description: "Your recording is being downloaded.",
        });
      } catch (error) {
        console.error('Error downloading recording:', error);
        toast({
          title: "Download Failed",
          description: "Failed to download recording.",
          variant: "destructive"
        });
      }
    } else {
      toast({
        title: "No Recording",
        description: "No audio data available for this recording.",
        variant: "destructive"
      });
    }
  };

  return (
    <section className="py-8 px-4 bg-gradient-hero">
      <div className="container max-w-6xl">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold mb-4">Recording Studio</h2>
          <p className="text-xl text-muted-foreground">
            Professional multi-track recording with real-time visualization
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recording Test Component */}
          <div className="lg:col-span-3 mb-6">
            <RecordingTest />
          </div>

          {/* Main Recording Interface */}
          <Card className="lg:col-span-2 p-8 bg-gradient-card backdrop-blur-sm border-border shadow-card">
            {/* Waveform Display */}
            <div className="mb-8">
              <div className="h-48 bg-secondary/30 rounded-lg border border-border flex items-center justify-center relative overflow-hidden">
                {/* Simulated waveform */}
                <div className="flex items-center gap-1 h-full w-full px-4">
                  {Array.from({ length: 100 }).map((_, i) => (
                    <div 
                      key={i}
                      className="flex-1 bg-gradient-primary rounded-full transition-all duration-200"
                      style={{ 
                        height: `${isRecording ? (Math.random() * 60 + 20) : 20}%`,
                        opacity: isRecording ? 0.8 : 0.2
                      }}
                    />
                  ))}
                </div>
                
                {/* Playhead */}
                <div className="absolute left-[30%] top-0 bottom-0 w-0.5 bg-accent shadow-accent" />
              </div>

              {/* Timeline */}
              <div className="flex justify-between text-xs text-muted-foreground mt-2 px-2">
                <span>00:00</span>
                <span>00:45</span>
                <span>01:30</span>
                <span>02:15</span>
                <span>03:00</span>
              </div>
            </div>

            {/* Recording Controls */}
            <div className="flex flex-col items-center gap-6">
              {/* Main Record Button */}
              <div className="relative">
                <Button 
                  variant="hero" 
                  size="icon" 
                  className={`h-20 w-20 rounded-full shadow-glow ${
                    isRecording ? 'bg-destructive hover:bg-destructive/90' : ''
                  }`}
                  onClick={isRecording ? stopRecording : startRecording}
                >
                  {isRecording ? <Square className="w-10 h-10" /> : <Mic className="w-10 h-10" />}
                </Button>
                {isRecording && (
                  <div className="absolute inset-0 rounded-full bg-destructive/20 animate-ping" />
                )}
              </div>

              {/* Playback Controls */}
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon">
                  <SkipBack className="w-5 h-5" />
                </Button>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="h-12 w-12"
                  onClick={isPlaying ? stopPlayback : playRecording}
                  disabled={!recordingSession}
                >
                  {isPlaying ? <Square className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                </Button>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="h-12 w-12"
                  onClick={pauseRecording}
                  disabled={!isRecording}
                >
                  <Pause className="w-6 h-6" />
                </Button>
                <Button variant="ghost" size="icon">
                  <SkipForward className="w-5 h-5" />
                </Button>
              </div>

            {/* Recording Info */}
            <div className="text-center space-y-2">
              <div className="text-2xl font-mono font-bold">
                {formatTime(recordingTime)}
              </div>
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                {isRecording && (
                  <>
                    <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
                    <span>{isPaused ? 'Recording paused' : 'Recording in progress'}</span>
                  </>
                )}
                {!isRecording && recordingTime === 0 && (
                  <span>Ready to record</span>
                )}
                {!isRecording && recordingTime > 0 && (
                  <span>Recording stopped</span>
                )}
              </div>
            </div>
            </div>

            {/* Track Meters */}
            <div className="mt-8 space-y-3">
              {tracks.map((track) => (
                <div key={track.id} className="flex items-center gap-4">
                  <span className="text-sm font-medium w-16">{track.name}</span>
                  <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-200 ${
                        track.level > 80 ? 'bg-destructive' : 'bg-gradient-primary'
                      }`}
                      style={{ width: `${track.level}%` }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground w-12 text-right">{track.level}%</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={() => setTracks(prev => prev.map(t => 
                      t.id === track.id ? { ...t, muted: !t.muted } : t
                    ))}
                  >
                    {track.muted ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
                  </Button>
                </div>
              ))}
            </div>
          </Card>

          {/* Recording History & Settings */}
          <div className="space-y-6">
            {/* Recent Recordings */}
            <Card className="p-6 bg-gradient-card backdrop-blur-sm border-border">
              <h3 className="font-semibold mb-4">Recent Recordings</h3>
              <div className="space-y-3">
                {recordings.slice(0, 3).map((recording) => (
                  <div key={recording.id} className="flex items-center justify-between p-3 rounded bg-secondary/30">
                    <div>
                      <p className="text-sm font-medium">Recording {recording.id}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatTime(recording.duration)} • {recording.startTime.toLocaleDateString()}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => downloadRecording(recording)}
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
                {recordings.length === 0 && (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No recordings yet
                  </p>
                )}
              </div>
            </Card>

            {/* Audio Settings */}
            <Card className="p-6 bg-gradient-card backdrop-blur-sm border-border">
              <h3 className="font-semibold mb-4">Audio Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Volume</label>
                  <Slider
                    value={volume}
                    onValueChange={setVolume}
                    max={100}
                    step={1}
                    className="w-full"
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm">Mute</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsMuted(!isMuted)}
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RecordingStudio;
