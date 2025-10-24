import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";

const ScheduleCalendar = () => {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const dates = Array.from({ length: 35 }, (_, i) => i + 1);
  
  const events = {
    5: [{ title: "AI and Work", type: "recording" }],
    12: [{ title: "Tech Trends", type: "publish" }],
    18: [{ title: "Guest Interview", type: "recording" }],
    24: [{ title: "Product Design", type: "scripting" }],
    26: [{ title: "New Episode", type: "publish" }],
  };

  return (
    <section className="py-16 px-4">
      <div className="container max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Publishing Schedule</h2>
          <p className="text-xl text-muted-foreground">
            Plan and automate your episode releases
          </p>
        </div>

        <Card className="p-6 bg-gradient-card backdrop-blur-sm border-border">
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <h3 className="text-2xl font-bold">October 2025</h3>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon">
                  <ChevronLeft className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </div>
            </div>
            <Button variant="hero" className="gap-2">
              <Plus className="w-4 h-4" />
              Schedule Episode
            </Button>
          </div>

          {/* Calendar Grid */}
          <div className="space-y-4">
            {/* Day Labels */}
            <div className="grid grid-cols-7 gap-2">
              {days.map((day) => (
                <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Date Grid */}
            <div className="grid grid-cols-7 gap-2">
              {dates.map((date) => {
                const hasEvent = events[date as keyof typeof events];
                const isToday = date === 24;
                
                return (
                  <div
                    key={date}
                    className={`min-h-[100px] p-2 rounded-lg border transition-all duration-200 ${
                      isToday 
                        ? 'bg-primary/10 border-primary' 
                        : 'bg-secondary/30 border-border hover:border-primary/50'
                    }`}
                  >
                    <div className={`text-sm font-medium mb-2 ${
                      isToday ? 'text-primary' : 'text-foreground'
                    }`}>
                      {date}
                    </div>
                    
                    {hasEvent && (
                      <div className="space-y-1">
                        {hasEvent.map((event, idx) => (
                          <div
                            key={idx}
                            className={`text-xs p-1.5 rounded truncate ${
                              event.type === 'recording' ? 'bg-primary/20 text-primary' :
                              event.type === 'publish' ? 'bg-accent/20 text-accent' :
                              'bg-muted text-muted-foreground'
                            }`}
                          >
                            {event.title}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-6 mt-6 pt-6 border-t border-border">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-primary/20" />
              <span className="text-sm text-muted-foreground">Recording Session</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-accent/20" />
              <span className="text-sm text-muted-foreground">Publish Date</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-muted" />
              <span className="text-sm text-muted-foreground">Scripting</span>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default ScheduleCalendar;
