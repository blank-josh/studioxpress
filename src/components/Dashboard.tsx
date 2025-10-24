import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, Clock, Calendar as CalendarIcon, Plus, Mic } from "lucide-react";

const Dashboard = () => {
  const stats = [
    { label: "Total Episodes", value: "24", change: "+3 this month", icon: Mic, trend: "up" },
    { label: "Hours Recorded", value: "48", change: "+12 this month", icon: Clock, trend: "up" },
    { label: "Upcoming", value: "5", change: "Next 7 days", icon: CalendarIcon, trend: "neutral" },
  ];

  const recentEpisodes = [
    { id: 1, title: "The Future of AI in Content Creation", status: "Published", date: "Oct 20, 2025" },
    { id: 2, title: "Building Better Workflows", status: "Recording", date: "Oct 22, 2025" },
    { id: 3, title: "Guest Interview: Tech Innovation", status: "Scripting", date: "Oct 24, 2025" },
  ];

  return (
    <section className="py-16 px-4">
      <div className="container max-w-7xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">Dashboard</h2>
            <p className="text-muted-foreground">Welcome back! Here's what's happening with your podcasts.</p>
          </div>
          <Button variant="hero" className="gap-2">
            <Plus className="w-5 h-5" />
            New Episode
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6 bg-gradient-card backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 hover:shadow-card">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <stat.icon className="w-6 h-6 text-primary" />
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

        {/* Recent Episodes */}
        <Card className="p-6 bg-gradient-card backdrop-blur-sm border-border">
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
                  <h4 className="font-medium mb-1">{episode.title}</h4>
                  <p className="text-sm text-muted-foreground">{episode.date}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    episode.status === 'Published' ? 'bg-accent/20 text-accent' :
                    episode.status === 'Recording' ? 'bg-primary/20 text-primary' :
                    'bg-muted text-muted-foreground'
                  }`}>
                    {episode.status}
                  </span>
                  <Button variant="ghost" size="sm">Edit</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Dashboard;
