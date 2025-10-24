import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mic, Square, Play, Pause, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const RecordingTest = () => {
  const { toast } = useToast();
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);
  const [audioChunks, setAudioChunks] = useState<Blob[]>([]);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [intervalId, setIntervalId] = useState<NodeJS.Timeout | null>(null);

  const startRecording = async () => {
    try {
      // Request microphone permission
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        } 
      });
      
      setStream(mediaStream);
      setAudioChunks([]);
      
      // Create MediaRecorder
      const recorder = new MediaRecorder(mediaStream, {
        mimeType: 'audio/webm;codecs=opus'
      });
      
      setMediaRecorder(recorder);
      
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          setAudioChunks(prev => [...prev, event.data]);
        }
      };
      
      recorder.onstop = () => {
        const blob = new Blob(audioChunks, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setAudioBlob(blob);
        setAudioUrl(url);
        
        toast({
          title: "Recording Complete",
          description: "Your recording has been saved successfully.",
        });
      };
      
      recorder.onerror = (event) => {
        console.error('MediaRecorder error:', event);
        toast({
          title: "Recording Error",
          description: "An error occurred during recording.",
          variant: "destructive"
        });
      };
      
      // Start recording
      recorder.start(1000);
      setIsRecording(true);
      setIsPaused(false);
      
      // Start timer
      const id = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
      setIntervalId(id);
      
      toast({
        title: "Recording Started",
        description: "Recording is now in progress.",
      });
      
    } catch (error) {
      console.error('Error starting recording:', error);
      toast({
        title: "Recording Failed",
        description: "Could not access microphone. Please check permissions.",
        variant: "destructive"
      });
    }
  };

  const stopRecording = () => {
    if (mediaRecorder && isRecording) {
      mediaRecorder.stop();
      setIsRecording(false);
      setIsPaused(false);
      
      if (intervalId) {
        clearInterval(intervalId);
        setIntervalId(null);
      }
      
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
        setStream(null);
      }
      
      toast({
        title: "Recording Stopped",
        description: "Recording has been stopped and saved.",
      });
    }
  };

  const pauseRecording = () => {
    if (mediaRecorder && isRecording) {
      if (isPaused) {
        mediaRecorder.resume();
        setIsPaused(false);
        const id = setInterval(() => {
          setRecordingTime(prev => prev + 1);
        }, 1000);
        setIntervalId(id);
      } else {
        mediaRecorder.pause();
        setIsPaused(true);
        if (intervalId) {
          clearInterval(intervalId);
          setIntervalId(null);
        }
      }
    }
  };

  const playRecording = () => {
    if (audioUrl) {
      const audio = new Audio(audioUrl);
      audio.play();
    }
  };

  const downloadRecording = () => {
    if (audioBlob) {
      const url = URL.createObjectURL(audioBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `recording-${Date.now()}.webm`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      toast({
        title: "Download Started",
        description: "Your recording is being downloaded.",
      });
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Card className="p-6 bg-gradient-card backdrop-blur-sm border-border">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold mb-2">Recording Test</h3>
        <p className="text-sm text-muted-foreground">Test the recording functionality</p>
      </div>

      <div className="space-y-6">
        {/* Recording Controls */}
        <div className="flex flex-col items-center gap-4">
          <div className="text-3xl font-mono font-bold">
            {formatTime(recordingTime)}
          </div>
          
          <div className="flex items-center gap-2">
            {isRecording && (
              <Badge variant="destructive" className="animate-pulse">
                {isPaused ? 'Paused' : 'Recording'}
              </Badge>
            )}
          </div>

          <div className="flex gap-3">
            {!isRecording ? (
              <Button onClick={startRecording} className="gap-2">
                <Mic className="w-4 h-4" />
                Start Recording
              </Button>
            ) : (
              <>
                <Button onClick={pauseRecording} variant="outline" className="gap-2">
                  {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                  {isPaused ? 'Resume' : 'Pause'}
                </Button>
                <Button onClick={stopRecording} variant="destructive" className="gap-2">
                  <Square className="w-4 h-4" />
                  Stop
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Playback Controls */}
        {audioUrl && (
          <div className="flex flex-col items-center gap-4 pt-4 border-t border-border">
            <h4 className="font-medium">Recording Complete</h4>
            <div className="flex gap-2">
              <Button onClick={playRecording} variant="outline" className="gap-2">
                <Play className="w-4 h-4" />
                Play
              </Button>
              <Button onClick={downloadRecording} variant="outline" className="gap-2">
                <Download className="w-4 h-4" />
                Download
              </Button>
            </div>
          </div>
        )}

        {/* Status */}
        <div className="text-center text-sm text-muted-foreground">
          {!isRecording && recordingTime === 0 && "Click 'Start Recording' to begin"}
          {isRecording && !isPaused && "Recording in progress..."}
          {isRecording && isPaused && "Recording paused"}
          {!isRecording && recordingTime > 0 && "Recording completed"}
        </div>
      </div>
    </Card>
  );
};

export default RecordingTest;
