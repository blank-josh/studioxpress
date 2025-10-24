import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, Clock, Calendar as CalendarIcon, Plus, Mic, Users, Download, Play, BarChart3, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import QuickActions from "./QuickActions";

const Dashboard = () => {
  const navigate = useNavigate();
  
  const stats = [
    { label: "Total Episodes", value: "24", change: "+3 this month", icon: Mic, trend: "up", color: "text-primary" },
    { label: "Hours Recorded", value: "48", change: "+12 this month", icon: Clock, trend: "up", color: "text-accent" },
    { label: "Total Downloads", value: "12.4K", change: "+2.1K this month", icon: Download, trend: "up", color: "text-green-500" },
    { label: "Active Listeners", value: "3.2K", change: "+450 this month", icon: Users, trend: "up", color: "text-blue-500" },
  ];

  const recentEpisodes = [
    { 
      id: 1, 
      title: "The Future of AI in Content Creation", 
      status: "Published", 
      date: "Oct 20, 2025",
      downloads: "2.1K",
      duration: "42:15",
      guest: "Dr. Sarah Chen"
    },
    { 
      id: 2, 
      title: "Building Better Workflows", 
      status: "Recording", 
      date: "Oct 22, 2025",
      progress: 65,
      duration: "38:30",
      guest: null
    },
    { 
      id: 3, 
      title: "Guest Interview: Tech Innovation", 
      status: "Scripting", 
      date: "Oct 24, 2025",
      progress: 30,
      duration: "45:00",
      guest: "Marcus Johnson"
    },
  ];

  const upcomingTasks = [
    { title: "Record Episode 25", type: "recording", due: "Today, 2:00 PM", priority: "high" },
    { title: "Edit AI Script", type: "editing", due: "Tomorrow, 10:00 AM", priority: "medium" },
    { title: "Schedule Guest Interview", type: "planning", due: "Oct 26", priority: "low" },
  ];

  const analytics = {
    totalPlays: "45.2K",
    avgDuration: "38:45",
    completionRate: "78%",
    topEpisode: "AI and the Future of Work"
  };

  return (
    <section className="py-8 px-4">
      <div className="container max-w-7xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">Dashboard</h2>
            <p className="text-muted-foreground">Welcome back! Here's what's happening with your podcasts.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => navigate("/app/planning")}>
              <CalendarIcon className="w-4 h-4 mr-2" />
              Plan Episode
            </Button>
            <Button variant="hero" className="gap-2" onClick={() => navigate("/app/record")}>
              <Plus className="w-5 h-5" />
              New Episode
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6 bg-gradient-card backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 hover:shadow-card">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                {stat.trend === "up" && (
                  <div className="flex items-center gap-1 text-accent text-sm">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                )}
              </div>
              <div>
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground mb-1">{stat.label}</div>
                <div className="text-xs text-accent">{stat.change}</div>
              </div>
            </Card>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          {/* Recent Episodes */}
          <Card className="lg:col-span-2 p-6 bg-gradient-card backdrop-blur-sm border-border">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold">Recent Episodes</h3>
              <Button variant="ghost" size="sm">View All</Button>
            </div>
            <div className="space-y-4">
              {recentEpisodes.map((episode) => (
                <div 
                  key={episode.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-medium">{episode.title}</h4>
                      <Badge variant={
                        episode.status === 'Published' ? 'default' :
                        episode.status === 'Recording' ? 'secondary' :
                        'outline'
                      }>
                        {episode.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{episode.date}</span>
                      <span>{episode.duration}</span>
                      {episode.downloads && <span>{episode.downloads} downloads</span>}
                      {episode.guest && <span>Guest: {episode.guest}</span>}
                    </div>
                    {episode.progress && (
                      <div className="mt-2">
                        <div className="flex justify-between text-xs text-muted-foreground mb-1">
                          <span>Progress</span>
                          <span>{episode.progress}%</span>
                        </div>
                        <Progress value={episode.progress} className="h-2" />
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">Edit</Button>
                    {episode.status === 'Published' && (
                      <Button variant="ghost" size="sm">
                        <Play className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Upcoming Tasks */}
          <Card className="p-6 bg-gradient-card backdrop-blur-sm border-border">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold">Upcoming Tasks</h3>
              <Button variant="ghost" size="sm">View All</Button>
            </div>
            <div className="space-y-4">
              {upcomingTasks.map((task, index) => (
                <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    task.priority === 'high' ? 'bg-destructive' :
                    task.priority === 'medium' ? 'bg-accent' :
                    'bg-muted-foreground'
                  }`} />
                  <div className="flex-1">
                    <h4 className="font-medium text-sm">{task.title}</h4>
                    <p className="text-xs text-muted-foreground">{task.due}</p>
                    <Badge variant="outline" className="mt-1 text-xs">
                      {task.type}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Analytics Overview */}
        <Card className="p-6 bg-gradient-card backdrop-blur-sm border-border">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold">Analytics Overview</h3>
            <Button variant="ghost" size="sm" onClick={() => navigate("/app/analytics")}>
              <BarChart3 className="w-4 h-4 mr-2" />
              View Details
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{analytics.totalPlays}</div>
              <div className="text-sm text-muted-foreground">Total Plays</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">{analytics.avgDuration}</div>
              <div className="text-sm text-muted-foreground">Avg Duration</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-500">{analytics.completionRate}</div>
              <div className="text-sm text-muted-foreground">Completion Rate</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-blue-500 truncate">{analytics.topEpisode}</div>
              <div className="text-sm text-muted-foreground">Top Episode</div>
            </div>
          </div>
        </Card>

        {/* Quick Actions */}
        <QuickActions />
      </div>
    </section>
  );
};

export default Dashboard;
