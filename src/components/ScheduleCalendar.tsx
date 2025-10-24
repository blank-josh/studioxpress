import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon, Clock, Mic, Upload, Edit, Trash2, Filter } from "lucide-react";
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, isToday } from "date-fns";

interface ScheduledEvent {
  id: string;
  title: string;
  type: "recording" | "publish" | "scripting" | "editing" | "meeting";
  date: Date;
  time: string;
  duration: number;
  description?: string;
  guest?: string;
  platform?: string;
  status: "scheduled" | "in-progress" | "completed" | "cancelled";
}

const ScheduleCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [viewMode, setViewMode] = useState<"month" | "week" | "day">("month");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<ScheduledEvent | null>(null);
  const [filterType, setFilterType] = useState<string>("all");
  
  const [events, setEvents] = useState<ScheduledEvent[]>([
    {
      id: "1",
      title: "AI and Work Episode Recording",
      type: "recording",
      date: new Date(2025, 9, 5),
      time: "14:00",
      duration: 60,
      description: "Recording episode about AI in the workplace",
      guest: "Dr. Sarah Chen",
      status: "scheduled"
    },
    {
      id: "2",
      title: "Tech Trends Episode Publish",
      type: "publish",
      date: new Date(2025, 9, 12),
      time: "09:00",
      duration: 0,
      description: "Publish latest tech trends episode",
      platform: "Spotify, Apple Podcasts",
      status: "scheduled"
    },
    {
      id: "3",
      title: "Guest Interview Recording",
      type: "recording",
      date: new Date(2025, 9, 18),
      time: "16:00",
      duration: 90,
      description: "Interview with industry expert",
      guest: "Marcus Johnson",
      status: "scheduled"
    },
    {
      id: "4",
      title: "Product Design Script Writing",
      type: "scripting",
      date: new Date(2025, 9, 24),
      time: "10:00",
      duration: 120,
      description: "Write script for product design episode",
      status: "scheduled"
    },
    {
      id: "5",
      title: "New Episode Publish",
      type: "publish",
      date: new Date(2025, 9, 26),
      time: "08:00",
      duration: 0,
      description: "Publish new episode to all platforms",
      platform: "All Platforms",
      status: "scheduled"
    }
  ]);

  const eventTypes = [
    { value: "recording", label: "Recording", color: "bg-primary/20 text-primary" },
    { value: "publish", label: "Publish", color: "bg-accent/20 text-accent" },
    { value: "scripting", label: "Scripting", color: "bg-blue-500/20 text-blue-500" },
    { value: "editing", label: "Editing", color: "bg-orange-500/20 text-orange-500" },
    { value: "meeting", label: "Meeting", color: "bg-green-500/20 text-green-500" }
  ];

  const getEventTypeColor = (type: string) => {
    const eventType = eventTypes.find(et => et.value === type);
    return eventType?.color || "bg-muted text-muted-foreground";
  };

  const getEventsForDate = (date: Date) => {
    return events.filter(event => 
      isSameDay(event.date, date) && 
      (filterType === "all" || event.type === filterType)
    );
  };

  const addEvent = (eventData: Partial<ScheduledEvent>) => {
    const newEvent: ScheduledEvent = {
      id: Date.now().toString(),
      title: eventData.title || "New Event",
      type: eventData.type || "recording",
      date: eventData.date || new Date(),
      time: eventData.time || "09:00",
      duration: eventData.duration || 60,
      description: eventData.description,
      guest: eventData.guest,
      platform: eventData.platform,
      status: "scheduled"
    };
    
    setEvents(prev => [...prev, newEvent]);
  };

  const updateEvent = (eventId: string, updates: Partial<ScheduledEvent>) => {
    setEvents(prev => prev.map(event => 
      event.id === eventId ? { ...event, ...updates } : event
    ));
  };

  const deleteEvent = (eventId: string) => {
    setEvents(prev => prev.filter(event => event.id !== eventId));
  };

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentDate(prev => 
      direction === "prev" ? subMonths(prev, 1) : addMonths(prev, 1)
    );
  };

  const getCalendarDays = () => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);
    const startDate = startOfMonth(currentDate);
    const endDate = endOfMonth(currentDate);
    
    return eachDayOfInterval({ start: startDate, end: endDate });
  };

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const calendarDays = getCalendarDays();

  return (
    <section className="py-8 px-4">
      <div className="container max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">Publishing Schedule</h2>
            <p className="text-muted-foreground">Plan and automate your episode releases</p>
          </div>
          <div className="flex gap-3">
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-40">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Events</SelectItem>
                {eventTypes.map(type => (
                  <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="hero" className="gap-2">
                  <Plus className="w-4 h-4" />
                  Schedule Event
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>
                    {editingEvent ? 'Edit Event' : 'Schedule New Event'}
                  </DialogTitle>
                </DialogHeader>
                <EventForm 
                  onSubmit={editingEvent ? (data) => updateEvent(editingEvent.id, data) : addEvent}
                  onClose={() => {
                    setIsDialogOpen(false);
                    setEditingEvent(null);
                  }}
                  initialData={editingEvent}
                />
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Calendar View */}
          <Card className="lg:col-span-3 p-6 bg-gradient-card backdrop-blur-sm border-border">
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <h3 className="text-2xl font-bold">{format(currentDate, 'MMMM yyyy')}</h3>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon" onClick={() => navigateMonth("prev")}>
                    <ChevronLeft className="w-5 h-5" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => navigateMonth("next")}>
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                </div>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant={viewMode === "month" ? "default" : "ghost"} 
                  size="sm"
                  onClick={() => setViewMode("month")}
                >
                  Month
                </Button>
                <Button 
                  variant={viewMode === "week" ? "default" : "ghost"} 
                  size="sm"
                  onClick={() => setViewMode("week")}
                >
                  Week
                </Button>
                <Button 
                  variant={viewMode === "day" ? "default" : "ghost"} 
                  size="sm"
                  onClick={() => setViewMode("day")}
                >
                  Day
                </Button>
              </div>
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
                {calendarDays.map((date) => {
                  const dayEvents = getEventsForDate(date);
                  const isCurrentMonth = isSameMonth(date, currentDate);
                  const isCurrentDay = isToday(date);
                  
                  return (
                    <div
                      key={date.toISOString()}
                      className={`min-h-[120px] p-2 rounded-lg border transition-all duration-200 ${
                        isCurrentDay 
                          ? 'bg-primary/10 border-primary' 
                          : isCurrentMonth
                          ? 'bg-secondary/30 border-border hover:border-primary/50'
                          : 'bg-muted/20 border-muted/30'
                      }`}
                    >
                      <div className={`text-sm font-medium mb-2 ${
                        isCurrentDay ? 'text-primary' : isCurrentMonth ? 'text-foreground' : 'text-muted-foreground'
                      }`}>
                        {format(date, 'd')}
                      </div>
                      
                      {dayEvents.length > 0 && (
                        <div className="space-y-1">
                          {dayEvents.slice(0, 3).map((event) => (
                            <div
                              key={event.id}
                              className={`text-xs p-1.5 rounded truncate cursor-pointer hover:opacity-80 transition-opacity ${getEventTypeColor(event.type)}`}
                              onClick={() => {
                                setEditingEvent(event);
                                setIsDialogOpen(true);
                              }}
                            >
                              <div className="flex items-center gap-1">
                                {event.type === 'recording' && <Mic className="w-3 h-3" />}
                                {event.type === 'publish' && <Upload className="w-3 h-3" />}
                                <span className="truncate">{event.title}</span>
                              </div>
                              <div className="text-xs opacity-75">{event.time}</div>
                            </div>
                          ))}
                          {dayEvents.length > 3 && (
                            <div className="text-xs text-muted-foreground">
                              +{dayEvents.length - 3} more
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-6 mt-6 pt-6 border-t border-border">
              {eventTypes.map((type) => (
                <div key={type.value} className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded ${type.color}`} />
                  <span className="text-sm text-muted-foreground">{type.label}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Upcoming Events Sidebar */}
          <div className="space-y-6">
            <Card className="p-6 bg-gradient-card backdrop-blur-sm border-border">
              <h3 className="font-semibold mb-4">Upcoming Events</h3>
              <div className="space-y-3">
                {events
                  .filter(event => event.date >= new Date())
                  .sort((a, b) => a.date.getTime() - b.date.getTime())
                  .slice(0, 5)
                  .map((event) => (
                    <div key={event.id} className="flex items-start gap-3 p-3 rounded bg-secondary/30">
                      <div className={`w-2 h-2 rounded-full mt-2 ${getEventTypeColor(event.type).split(' ')[0]}`} />
                      <div className="flex-1">
                        <h4 className="text-sm font-medium">{event.title}</h4>
                        <p className="text-xs text-muted-foreground">
                          {format(event.date, 'MMM d')} at {event.time}
                        </p>
                        {event.guest && (
                          <p className="text-xs text-muted-foreground">Guest: {event.guest}</p>
                        )}
                      </div>
                      <div className="flex gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => {
                            setEditingEvent(event);
                            setIsDialogOpen(true);
                          }}
                        >
                          <Edit className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => deleteEvent(event.id)}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                {events.filter(event => event.date >= new Date()).length === 0 && (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No upcoming events
                  </p>
                )}
              </div>
            </Card>

            {/* Quick Stats */}
            <Card className="p-6 bg-gradient-card backdrop-blur-sm border-border">
              <h3 className="font-semibold mb-4">This Month</h3>
              <div className="space-y-3">
                {eventTypes.map((type) => {
                  const count = events.filter(event => 
                    event.type === type.value && 
                    isSameMonth(event.date, currentDate)
                  ).length;
                  
                  return (
                    <div key={type.value} className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{type.label}</span>
                      <Badge variant="outline" className="text-xs">
                        {count}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

// Event Form Component
const EventForm = ({ 
  onSubmit, 
  onClose, 
  initialData 
}: { 
  onSubmit: (data: Partial<ScheduledEvent>) => void;
  onClose: () => void;
  initialData?: ScheduledEvent | null;
}) => {
  const [formData, setFormData] = useState({
    title: initialData?.title || "",
    type: initialData?.type || "recording",
    date: initialData?.date || new Date(),
    time: initialData?.time || "09:00",
    duration: initialData?.duration || 60,
    description: initialData?.description || "",
    guest: initialData?.guest || "",
    platform: initialData?.platform || "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="title">Event Title</Label>
        <Input
          id="title"
          value={formData.title}
          onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
          placeholder="Enter event title"
          required
        />
      </div>

      <div>
        <Label htmlFor="type">Event Type</Label>
        <Select value={formData.type} onValueChange={(value) => setFormData(prev => ({ ...prev, type: value as any }))}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="recording">Recording</SelectItem>
            <SelectItem value="publish">Publish</SelectItem>
            <SelectItem value="scripting">Scripting</SelectItem>
            <SelectItem value="editing">Editing</SelectItem>
            <SelectItem value="meeting">Meeting</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="date">Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-full justify-start text-left font-normal">
                <CalendarIcon className="mr-2 h-4 w-4" />
                {format(formData.date, 'PPP')}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={formData.date}
                onSelect={(date) => setFormData(prev => ({ ...prev, date: date || new Date() }))}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <div>
          <Label htmlFor="time">Time</Label>
          <Input
            id="time"
            type="time"
            value={formData.time}
            onChange={(e) => setFormData(prev => ({ ...prev, time: e.target.value }))}
          />
        </div>
      </div>

      <div>
        <Label htmlFor="duration">Duration (minutes)</Label>
        <Input
          id="duration"
          type="number"
          value={formData.duration}
          onChange={(e) => setFormData(prev => ({ ...prev, duration: parseInt(e.target.value) || 0 }))}
          placeholder="60"
        />
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
          placeholder="Event description"
          rows={3}
        />
      </div>

      <div>
        <Label htmlFor="guest">Guest (Optional)</Label>
        <Input
          id="guest"
          value={formData.guest}
          onChange={(e) => setFormData(prev => ({ ...prev, guest: e.target.value }))}
          placeholder="Guest name"
        />
      </div>

      <div>
        <Label htmlFor="platform">Platform (Optional)</Label>
        <Input
          id="platform"
          value={formData.platform}
          onChange={(e) => setFormData(prev => ({ ...prev, platform: e.target.value }))}
          placeholder="Spotify, Apple Podcasts, etc."
        />
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onClose} className="flex-1">
          Cancel
        </Button>
        <Button type="submit" className="flex-1">
          {initialData ? 'Update Event' : 'Schedule Event'}
        </Button>
      </div>
    </form>
  );
};

export default ScheduleCalendar;
