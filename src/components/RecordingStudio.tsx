import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mic, Square, Pause, Play, SkipBack, SkipForward } from "lucide-react";

const RecordingStudio = () => {
  return (
    <section className="py-16 px-4 bg-gradient-hero">
      <div className="container max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Recording Studio</h2>
          <p className="text-xl text-muted-foreground">
            Professional multi-track recording with real-time visualization
          </p>
        </div>

        <Card className="p-8 bg-gradient-card backdrop-blur-sm border-border shadow-card">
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
                      height: `${Math.random() * 60 + 20}%`,
                      opacity: i < 30 ? 0.8 : 0.2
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
                className="h-20 w-20 rounded-full shadow-glow"
              >
                <Mic className="w-10 h-10" />
              </Button>
              <div className="absolute inset-0 rounded-full bg-accent/20 animate-ping" />
            </div>

            {/* Playback Controls */}
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon">
                <SkipBack className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="icon" className="h-12 w-12">
                <Play className="w-6 h-6" />
              </Button>
              <Button variant="outline" size="icon" className="h-12 w-12">
                <Pause className="w-6 h-6" />
              </Button>
              <Button variant="outline" size="icon" className="h-12 w-12">
                <Square className="w-6 h-6" />
              </Button>
              <Button variant="ghost" size="icon">
                <SkipForward className="w-5 h-5" />
              </Button>
            </div>

            {/* Recording Info */}
            <div className="text-center space-y-2">
              <div className="text-2xl font-mono font-bold">00:01:23</div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
                <span>Recording in progress</span>
              </div>
            </div>
          </div>

          {/* Track Meters */}
          <div className="mt-8 space-y-3">
            {[
              { name: "Host", level: 75 },
              { name: "Guest", level: 60 },
            ].map((track) => (
              <div key={track.name} className="flex items-center gap-4">
                <span className="text-sm font-medium w-16">{track.name}</span>
                <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-primary transition-all duration-200"
                    style={{ width: `${track.level}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground w-12 text-right">{track.level}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
};

export default RecordingStudio;
